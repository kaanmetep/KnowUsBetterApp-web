/* PostHog events without the SDK (keeps the page tiny). Same project as the
   app; phc_ keys are public by design. Never put an email in these. */
const POSTHOG_KEY = "phc_rodAQxcicWjwhx6vJyYKMzmg9hrBqgCqq48ZBT4Scs97";
const POSTHOG_URL = "https://us.i.posthog.com/i/v0/e/";

export type PageInfo = { platform: string; inApp: string | null; source: string; lang: string };

function visitorId() {
  try {
    const saved = localStorage.getItem("kub_vid");
    if (saved) return saved;
    const id = crypto.randomUUID();
    localStorage.setItem("kub_vid", id);
    return id;
  } catch {
    return Math.random().toString(36).slice(2);
  }
}

export function sendEvent(event: string, page: PageInfo) {
  const body = JSON.stringify({
    api_key: POSTHOG_KEY,
    event,
    distinct_id: visitorId(),
    properties: {
      platform: page.platform,
      in_app: page.inApp ?? "none",
      source: page.source,
      lang: page.lang,
      $current_url: location.href,
      $referrer: document.referrer || undefined,
      $process_person_profile: false,
    },
  });
  try {
    fetch(POSTHOG_URL, { method: "POST", body, keepalive: true, headers: { "Content-Type": "application/json" } }).catch(
      () => {},
    );
  } catch {}
}
