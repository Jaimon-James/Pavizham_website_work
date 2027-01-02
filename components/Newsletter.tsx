"use client";

import { useState, type FormEvent } from "react";
import { newsletterContent } from "@/lib/content";
import Reveal from "./Reveal";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Newsletter sign-up on a dark green band. Front-end only for now: validates the
// address and thanks the visitor; no email is sent anywhere yet.
export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(EMAIL_PATTERN.test(email) ? "success" : "error");
  }

  return (
    <section id="newsletter" className="pv-band pv-newsletter pv-on-dark" aria-labelledby="newsletter-title">
      <Reveal>
        <h2 id="newsletter-title">{newsletterContent.title}</h2>
        <form onSubmit={handleSubmit} noValidate className="pv-newsletter-form">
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
            autoComplete="email"
            aria-invalid={status === "error"}
            aria-describedby="newsletter-status"
          />
          <button type="submit">{newsletterContent.ctaLabel}</button>
        </form>
        <p id="newsletter-status" aria-live="polite" className="pv-newsletter-status">
          {status === "success" && "Thanks — we'll be in touch."}
          {status === "error" && "Please enter a valid email address."}
        </p>
      </Reveal>
    </section>
  );
}
