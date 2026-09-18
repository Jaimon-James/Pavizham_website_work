"use client";

import { useState, type FormEvent } from "react";
import { newsletterContent } from "@/lib/content";
import Reveal from "./Reveal";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(EMAIL_PATTERN.test(email) ? "success" : "error");
  }

  const finePrint = newsletterContent.finePrint
    .replace("{phone}", newsletterContent.phone)
    .replace("{email}", newsletterContent.email);

  return (
    <section id="contact" className="bg-brand py-[88px] text-center text-on-brand">
      <div className="mx-auto max-w-[1180px] px-6">
        <Reveal>
          <h2 className="mx-auto max-w-[680px] text-[clamp(1.7rem,3.8vw,2.4rem)] text-on-brand">
            {newsletterContent.title}
          </h2>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mx-auto mt-[30px] flex max-w-[460px] flex-wrap justify-center gap-3"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setStatus("idle");
              }}
              placeholder="you@email.com"
              aria-invalid={status === "error"}
              className="min-w-[200px] flex-1 rounded-full border-none px-[18px] py-[13px] text-[15px] text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            />
            <button
              type="submit"
              className="rounded-full bg-ink px-6 py-[13px] text-[15px] font-bold text-on-brand transition-colors hover:bg-ink/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              {newsletterContent.ctaLabel}
            </button>
          </form>
          <p aria-live="polite" className="mt-3 min-h-[1.2em] text-[13px] text-on-brand">
            {status === "success" && "Thanks — we'll be in touch."}
            {status === "error" && "Please enter a valid email address."}
          </p>
          <p className="mt-1 text-[12.5px] text-on-brand/75">{finePrint}</p>
        </Reveal>
      </div>
    </section>
  );
}
