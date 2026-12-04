"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { sendEvent, type PageInfo } from "../posthog";

type Words = {
  title: string;
  sub: string;
  placeholder: string;
  button: string;
  consent: string;
  privacy: string;
  done: string;
  doneSub: string;
  invalid: string;
  failed: string;
};

type Props = { words: Words; page: PageInfo; url: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SAVED_KEY = "kub_android_waitlist";
const TIMEOUT_MS = 15_000;

function alreadyJoined() {
  try {
    return localStorage.getItem(SAVED_KEY) === "1";
  } catch {
    return false;
  }
}

/* "Tell me when it's on Android": the address goes straight to the game
   server, which keeps it in its own table. It never goes to analytics. */
export default function AndroidWaitlist({ words: w, page, url }: Props) {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState(""); // honeypot: people never see it
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  // After mount, so the server and first client render match.
  useEffect(() => {
    if (alreadyJoined()) setState("done");
  }, []);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (state === "sending") return;
    const value = email.trim();
    if (!EMAIL_RE.test(value)) {
      setError(w.invalid);
      return;
    }
    setError(null);
    setState("sending");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value, source: page.source, language: page.lang, website }),
        signal: controller.signal,
      });
      if (res.status === 400) {
        setError(w.invalid);
        setState("idle");
        return;
      }
      if (!res.ok) throw new Error(String(res.status));
      try {
        localStorage.setItem(SAVED_KEY, "1");
      } catch {}
      setState("done");
      sendEvent("bio_waitlist_join", page);
    } catch {
      setError(w.failed);
      setState("idle");
      sendEvent("bio_waitlist_failed", page);
    } finally {
      clearTimeout(timer);
    }
  }

  if (state === "done") {
    return (
      <div className="w-full rounded-2xl border border-match-border bg-white px-5 py-5 text-center" role="status">
        <p className="font-serif text-[20px] font-bold text-match-ink">{w.done}</p>
        <p className="mt-1.5 text-[14px] leading-snug text-muted">{w.doneSub}</p>
      </div>
    );
  }

  const [before, after] = w.consent.split("{privacy}");

  return (
    <form
      onSubmit={submit}
      noValidate
      className="w-full rounded-2xl border border-accent-border bg-white px-5 pb-4 pt-5 text-center shadow-[0_18px_36px_-18px_rgba(74,24,38,0.25)]"
    >
      <p className="font-serif text-[21px] font-bold leading-tight text-ink">{w.title}</p>
      <p className="mt-1.5 text-[14px] leading-snug text-muted">{w.sub}</p>

      {/* Off-screen trap field: bots fill every input, people never reach it. */}
      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="absolute -left-[9999px] h-px w-px opacity-0"
      />

      <input
        type="email"
        name="email"
        inputMode="email"
        autoComplete="email"
        autoCapitalize="none"
        spellCheck={false}
        maxLength={254}
        required
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          if (error) setError(null);
        }}
        placeholder={w.placeholder}
        aria-label={w.placeholder}
        aria-invalid={error ? true : undefined}
        className="mt-4 h-[52px] w-full rounded-xl border border-hairline bg-sand px-4 text-[16px] text-ink outline-none placeholder:text-faint focus:border-accent"
      />
      {error && (
        <p className="mt-2 text-left text-[13px] font-semibold text-accent-deep" role="alert">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={state === "sending"}
        className="mt-3 flex h-[52px] w-full items-center justify-center rounded-xl bg-ink text-[17px] font-bold text-white transition-transform active:scale-[0.98] disabled:opacity-60"
      >
        {state === "sending" ? "…" : w.button}
      </button>
      <p className="mt-3 text-[12px] leading-snug text-faint">
        {before}
        <Link href="/privacy-policy#android-waitlist" className="underline underline-offset-2">
          {w.privacy}
        </Link>
        {after}
      </p>
    </form>
  );
}
