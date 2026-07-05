import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Track an event. Hooks into PostHog if present, forwards to backend for DB log.
export const track = (event, properties = {}) => {
  try {
    if (typeof window !== "undefined" && window.posthog?.capture) {
      window.posthog.capture(event, properties);
    }
    // Also forward to backend for our own analytics log (best-effort)
    axios.post(`${API}/analytics/event`, { event, properties }).catch(() => {});
  } catch (e) {
    // Silent — analytics never breaks UX
  }
};
