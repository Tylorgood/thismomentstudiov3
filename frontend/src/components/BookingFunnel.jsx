import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { toast } from "sonner";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { FUNNEL } from "@/constants/testIds";
import { track } from "@/lib/analytics";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const paths = [
  {
    id: "event",
    label: "I'm planning an event",
    sub: "Weddings, launches, brand nights",
  },
  {
    id: "creator",
    label: "I'm a creator or performer",
    sub: "Live shows, tours, visual campaigns",
  },
  {
    id: "website",
    label: "I need a website or campaign",
    sub: "Landing pages, brand rollouts",
  },
  {
    id: "custom",
    label: "I want a custom experience",
    sub: "Something we haven't imagined yet",
  },
];

export default function BookingFunnel() {
  const [selected, setSelected] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    event_type: "",
    event_date: "",
    budget: "",
    message: "",
  });

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Name, email and a short message are required.");
      return;
    }
    setSubmitting(true);
    try {
      const payload = { ...form, path: selected };
      const res = await axios.post(`${API}/bookings`, payload);
      track("booking_submit", { path: selected, email_sent: res.data.email_sent });
      setDone(true);
      toast.success("Received. We'll be in touch within 48 hours.");
    } catch (err) {
      toast.error("Something went wrong. Please email Admin@thismoment.studio directly.");
      track("booking_submit_error", { path: selected });
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setDone(false);
    setSelected(null);
    setForm({
      name: "",
      email: "",
      phone: "",
      event_type: "",
      event_date: "",
      budget: "",
      message: "",
    });
  };

  return (
    <section
      id="book"
      data-testid={FUNNEL.section}
      className="relative py-24 md:py-40 px-6 md:px-16 bg-ink-950 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/4 h-80 w-80 rounded-full bg-gold/10 blur-[140px]" />
        <div className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-indigo-500/10 blur-[140px]" />
      </div>

      <div className="relative max-w-5xl mx-auto">
        <div className="text-center mb-14 md:mb-20">
          <div className="inline-flex items-center gap-3 mb-5">
            <span className="h-px w-10 bg-gold" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-gold">
              Scene 05 · Book the Studio
            </span>
            <span className="h-px w-10 bg-gold" />
          </div>
          <h2 className="font-display text-white text-4xl md:text-6xl lg:text-7xl leading-[1] tracking-tight max-w-3xl mx-auto">
            Choose your entrance.
          </h2>
          <p className="mt-6 text-white/60 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Every moment starts with an intention. Pick your path and tell us
            what you&apos;re building — we&apos;ll respond within 48 hours.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {done ? (
            <motion.div
              key="success"
              data-testid={FUNNEL.success}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="glass p-10 md:p-16 text-center"
            >
              <div className="mx-auto mb-8 h-16 w-16 rounded-full bg-gold flex items-center justify-center text-ink-950">
                <Check size={28} strokeWidth={3} />
              </div>
              <h3 className="font-display text-white text-3xl md:text-5xl tracking-tight">
                Your moment is on the calendar.
              </h3>
              <p className="mt-4 text-white/60 max-w-md mx-auto">
                We received your request. Expect a personal reply from the studio
                within 48 hours at{" "}
                <span className="text-white">{form.email}</span>.
              </p>
              <button
                onClick={reset}
                className="mt-8 text-[11px] tracking-[0.32em] uppercase glass px-6 py-3 text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                Start another inquiry
              </button>
            </motion.div>
          ) : !selected ? (
            <motion.div
              key="paths"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6"
            >
              {paths.map((p, i) => (
                <motion.button
                  key={p.id}
                  data-testid={FUNNEL.option(p.id)}
                  onClick={() => {
                    setSelected(p.id);
                    track("booking_path_selected", { path: p.id });
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="group relative glass p-8 md:p-10 text-left overflow-hidden cursor-pointer"
                >
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br from-gold/15 to-transparent" />
                  <div className="relative flex items-start justify-between gap-6">
                    <div>
                      <div className="text-[10px] tracking-[0.4em] uppercase text-gold mb-3">
                        Path 0{i + 1}
                      </div>
                      <h3 className="font-display text-white text-2xl md:text-3xl leading-tight tracking-tight">
                        {p.label}
                      </h3>
                      <p className="mt-3 text-sm text-white/60 leading-relaxed">
                        {p.sub}
                      </p>
                    </div>
                    <ArrowRight
                      size={22}
                      className="text-white/40 group-hover:text-gold group-hover:translate-x-1 transition-all shrink-0 mt-1"
                    />
                  </div>
                </motion.button>
              ))}
            </motion.div>
          ) : (
            <motion.form
              key="form"
              data-testid={FUNNEL.form}
              onSubmit={submit}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="glass p-8 md:p-12"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                <div>
                  <div className="text-[10px] tracking-[0.4em] uppercase text-gold">
                    {paths.find((p) => p.id === selected)?.label}
                  </div>
                  <div className="font-display text-white text-2xl md:text-3xl tracking-tight mt-1">
                    Tell us the shape of it.
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="text-[10px] tracking-[0.32em] uppercase text-white/50 hover:text-white cursor-pointer"
                >
                  ← Change path
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Field
                  label="Your name"
                  name="name"
                  value={form.name}
                  onChange={(v) => update("name", v)}
                  required
                />
                <Field
                  label="Email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={(v) => update("email", v)}
                  required
                />
                <Field
                  label="Phone (optional)"
                  name="phone"
                  value={form.phone}
                  onChange={(v) => update("phone", v)}
                />
                <Field
                  label="Type of event / project"
                  name="event_type"
                  value={form.event_type}
                  onChange={(v) => update("event_type", v)}
                />
                <Field
                  label="Preferred date"
                  name="event_date"
                  type="date"
                  value={form.event_date}
                  onChange={(v) => update("event_date", v)}
                />
                <Field
                  label="Budget range"
                  name="budget"
                  value={form.budget}
                  onChange={(v) => update("budget", v)}
                  placeholder="e.g. $15k – $50k"
                />
                <div className="md:col-span-2">
                  <label className="block text-[10px] tracking-[0.32em] uppercase text-white/50 mb-2">
                    What are you building?
                  </label>
                  <textarea
                    data-testid={FUNNEL.input("message")}
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => update("message", e.target.value)}
                    placeholder="A few sentences on the moment you want to create."
                    className="w-full bg-white/5 border border-white/10 focus:border-gold outline-none text-white p-4 text-sm leading-relaxed transition-colors resize-none"
                  />
                </div>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <p className="text-[10px] tracking-[0.28em] uppercase text-white/40 max-w-md">
                  By submitting you agree to be contacted by This Moment Studio.
                  We reply within 48 hours.
                </p>
                <button
                  type="submit"
                  data-testid={FUNNEL.submit}
                  disabled={submitting}
                  className="inline-flex items-center gap-3 bg-gold text-ink-950 px-8 py-4 text-[11px] tracking-[0.32em] uppercase font-medium hover:bg-white transition-colors disabled:opacity-60 cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Sending
                    </>
                  ) : (
                    <>
                      Send the Signal
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function Field({ label, name, value, onChange, type = "text", placeholder, required }) {
  return (
    <div>
      <label className="block text-[10px] tracking-[0.32em] uppercase text-white/50 mb-2">
        {label}
      </label>
      <input
        data-testid={FUNNEL.input(name)}
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-white/5 border border-white/10 focus:border-gold outline-none text-white p-4 text-sm transition-colors"
      />
    </div>
  );
}
