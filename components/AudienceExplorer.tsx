"use client";

import { useState } from "react";

const views = [
  {
    key: "students",
    title: "Students",
    bullets: [
      "Guided outreach templates",
      "Priority matches (Premium)",
      "Auto scheduling + reminders",
    ],
  },
  {
    key: "mentors",
    title: "Mentors",
    bullets: [
      "Verified requests with context",
      "One-click accept / reschedule",
      "Rewards and recognition",
    ],
  },
  {
    key: "orgs",
    title: "Organizations",
    bullets: [
      "Sponsor mentorship",
      "Run cohorts",
      "Engagement insights",
    ],
  },
] as const;

export default function AudienceExplorer() {
  const [active, setActive] = useState(views[0].key);

  const current = views.find(v => v.key === active) ?? views[0];

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
      <div className="flex flex-wrap gap-2">
        {views.map(v => (
          <button
            key={v.key}
            type="button"
            onClick={() => setActive(v.key)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition
              ${active === v.key ? "bg-white text-neutral-950" : "bg-white/10 text-white/80 hover:bg-white/15"}`}
          >
            {v.title}
          </button>
        ))}
      </div>
      <div className="mt-6">
        <div className="text-lg font-semibold text-white">{current.title} view</div>
        <ul className="mt-3 space-y-2 text-sm text-white/75">
          {current.bullets.map(b => (
            <li key={b} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-white/60" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
