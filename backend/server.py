from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import asyncio
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr, ConfigDict
from typing import List, Optional, Literal
import uuid
from datetime import datetime, timezone

import resend

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Resend config
RESEND_API_KEY = os.environ.get('RESEND_API_KEY', '')
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev')
ADMIN_EMAIL = os.environ.get('ADMIN_EMAIL', 'Admin@thismoment.studio')
if RESEND_API_KEY:
    resend.api_key = RESEND_API_KEY

app = FastAPI(title="This Moment Studio API")
api_router = APIRouter(prefix="/api")

logging.basicConfig(level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


# ---------------- Models ----------------
BookingPath = Literal["event", "creator", "website", "custom"]


class BookingCreate(BaseModel):
    path: BookingPath
    name: str
    email: EmailStr
    phone: Optional[str] = None
    event_type: Optional[str] = None
    event_date: Optional[str] = None
    budget: Optional[str] = None
    message: str


class Booking(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    path: BookingPath
    name: str
    email: EmailStr
    phone: Optional[str] = None
    event_type: Optional[str] = None
    event_date: Optional[str] = None
    budget: Optional[str] = None
    message: str
    created_at: str = Field(
        default_factory=lambda: datetime.now(timezone.utc).isoformat()
    )
    email_sent: bool = False


# ---------------- Email helper ----------------
def _build_booking_email_html(b: Booking) -> str:
    path_label = {
        "event": "Planning an Event",
        "creator": "Creator / Performer",
        "website": "Website / Campaign",
        "custom": "Custom Experience",
    }.get(b.path, b.path)
    rows = [
        ("Path", path_label),
        ("Name", b.name),
        ("Email", b.email),
        ("Phone", b.phone or "—"),
        ("Event Type", b.event_type or "—"),
        ("Preferred Date", b.event_date or "—"),
        ("Budget", b.budget or "—"),
        ("Submitted", b.created_at),
    ]
    row_html = "".join(
        f'<tr><td style="padding:8px 12px;color:#A1A1AA;border-bottom:1px solid #1f1f22;'
        f'font-family:Helvetica,Arial,sans-serif;font-size:12px;text-transform:uppercase;'
        f'letter-spacing:2px;">{k}</td>'
        f'<td style="padding:8px 12px;color:#fff;border-bottom:1px solid #1f1f22;'
        f'font-family:Helvetica,Arial,sans-serif;font-size:14px;">{v}</td></tr>'
        for k, v in rows
    )
    return f"""
    <div style="background:#050505;padding:40px 0;font-family:Helvetica,Arial,sans-serif;">
      <table role="presentation" cellpadding="0" cellspacing="0" width="560"
             align="center" style="background:#0a0a0a;border:1px solid #1f1f22;">
        <tr><td style="padding:32px 32px 8px 32px;">
          <div style="color:#D4AF37;font-size:11px;letter-spacing:4px;
                      text-transform:uppercase;">This Moment Studio</div>
          <h1 style="color:#fff;font-size:24px;margin:12px 0 4px;font-weight:400;
                     letter-spacing:-.5px;">New Booking Inquiry</h1>
          <p style="color:#A1A1AA;font-size:13px;margin:0;">A new moment awaits.</p>
        </td></tr>
        <tr><td style="padding:16px 32px 8px 32px;">
          <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
            {row_html}
          </table>
        </td></tr>
        <tr><td style="padding:16px 32px 32px 32px;">
          <div style="color:#A1A1AA;font-size:12px;letter-spacing:2px;
                      text-transform:uppercase;margin-bottom:8px;">Message</div>
          <div style="color:#fff;font-size:14px;line-height:1.6;white-space:pre-wrap;">
            {b.message}
          </div>
        </td></tr>
        <tr><td style="padding:0 32px 32px 32px;">
          <a href="mailto:{b.email}" style="display:inline-block;padding:12px 24px;
             background:#D4AF37;color:#050505;text-decoration:none;font-size:12px;
             letter-spacing:3px;text-transform:uppercase;">Reply to {b.name}</a>
        </td></tr>
      </table>
    </div>
    """


async def _send_booking_email(b: Booking) -> bool:
    if not RESEND_API_KEY:
        logger.info("RESEND_API_KEY not set; skipping email send")
        return False
    try:
        params = {
            "from": SENDER_EMAIL,
            "to": [ADMIN_EMAIL],
            "subject": f"New booking: {b.name} — {b.path}",
            "html": _build_booking_email_html(b),
            "reply_to": b.email,
        }
        await asyncio.to_thread(resend.Emails.send, params)
        return True
    except Exception as e:
        logger.error(f"Failed to send booking email: {e}")
        return False


# ---------------- Routes ----------------
@api_router.get("/")
async def root():
    return {"message": "This Moment Studio API", "version": "v3"}


@api_router.get("/health")
async def health():
    return {
        "status": "ok",
        "email_enabled": bool(RESEND_API_KEY),
        "admin_email": ADMIN_EMAIL,
    }


@api_router.post("/bookings", response_model=Booking)
async def create_booking(payload: BookingCreate):
    booking = Booking(**payload.model_dump())
    doc = booking.model_dump()
    await db.bookings.insert_one(doc)
    # Fire email (best-effort)
    sent = await _send_booking_email(booking)
    if sent:
        await db.bookings.update_one(
            {"id": booking.id}, {"$set": {"email_sent": True}}
        )
        booking.email_sent = True
    return booking


@api_router.get("/bookings", response_model=List[Booking])
async def list_bookings():
    docs = await db.bookings.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    return docs


# ---------------- Analytics events (optional hook) ----------------
class AnalyticsEvent(BaseModel):
    event: str
    properties: Optional[dict] = None


@api_router.post("/analytics/event")
async def track_event(evt: AnalyticsEvent):
    doc = {
        "id": str(uuid.uuid4()),
        "event": evt.event,
        "properties": evt.properties or {},
        "at": datetime.now(timezone.utc).isoformat(),
    }
    await db.analytics_events.insert_one(doc)
    return {"ok": True, "id": doc["id"]}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
