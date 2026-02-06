"use client";

import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setStatus("sent");
      }}
      className="grid gap-4"
    >
      <div className="grid gap-2">
        <label className="text-sm font-semibold text-slate-900">Name</label>
        <input
          className="h-11 rounded-xl border border-slate-200 px-4 text-sm outline-none focus:ring-2 focus:ring-slate-900/10"
          placeholder="Your name"
          required
        />
      </div>
      <div className="grid gap-2">
        <label className="text-sm font-semibold text-slate-900">Email</label>
        <input
          type="email"
          className="h-11 rounded-xl border border-slate-200 px-4 text-sm outline-none focus:ring-2 focus:ring-slate-900/10"
          placeholder="you@school.edu"
          required
        />
      </div>
      <div className="grid gap-2">
        <label className="text-sm font-semibold text-slate-900">Message</label>
        <textarea
          className="min-h-[110px] rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-slate-900/10"
          placeholder="Tell us if you're a student, mentor, or organization…"
        />
      </div>
      <button
        type="submit"
        className="h-11 rounded-full bg-neutral-950 px-6 text-sm font-semibold text-white transition hover:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-neutral-950/20"
      >
        {status === "sent" ? "Submitted" : "Submit"}
      </button>
      {status === "sent" ? (
        <p className="text-sm text-slate-600">Thanks — we’ll follow up soon.</p>
      ) : null}
    </form>
  );
}
