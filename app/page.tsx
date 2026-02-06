"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
// ✅ IMPORTANT: Most common cause of blank preview is incorrect export type.
// If your component is exported as `export function NetworkGraphic(...)`, you MUST import it like this:
import { NetworkGraphic } from "@/components/NetworkGraphic";
// If your file uses `export default function NetworkGraphic(...)`, then switch back to:
// import NetworkGraphic from "@/components/NetworkGraphic";

import StickyPilotBar from "@/components/StickyPilotBar";
import ContactForm from "@/components/ContactForm";
import ScrollReveal from "@/components/ScrollReveal";
import AudienceExplorer from "@/components/AudienceExplorer";

type SectionProps = {
  id?: string;
  className?: string;
  theme?: "light" | "dark" | "tint";
  children: React.ReactNode;
};

function Section({ id, className, theme = "light", children }: SectionProps) {
  const themeClasses =
    theme === "dark"
      ? "bg-neutral-950 text-white"
      : theme === "tint"
        ? "bg-[#eef2ff] text-slate-900"
        : "bg-white text-slate-900";

  return (
    <section id={id} className={`relative ${themeClasses} ${className ?? ""}`}>
      <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-12 px-6 py-24 md:px-10 lg:py-[120px]">
        {children}
      </div>
    </section>
  );
}

function HeaderLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className="rounded-md px-1 py-1 text-sm font-medium text-white/80 transition-colors duration-300 hover:text-white focus:outline-none focus:ring-2 focus:ring-white/30"
    >
      {children}
    </a>
  );
}

function PrimaryCTA({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center rounded-full bg-white px-4 py-2 text-sm font-semibold text-neutral-950 transition hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-white/30"
    >
      {children}
    </a>
  );
}

function GhostCTA({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/30"
    >
      {children}
    </a>
  );
}

function DemoCTA() {
  return (
    <a
      href="https://demo.coffeeconnex.ca"
      // ✅ Your previous error 404 was because you had no https earlier.
      // ✅ Keep target blank for external domain; otherwise Next may treat it as internal.
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open CoffeeConnex demo in a new tab"
      className="group relative inline-flex items-center justify-center overflow-hidden rounded-full px-4 py-2 text-sm font-semibold text-white
                 border border-white/15 bg-white/5 backdrop-blur-md transition
                 hover:border-white/25 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/30"
    >
      {/* subtle moving sheen */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-10 translate-x-[-60%] rotate-12 bg-gradient-to-r from-transparent via-white/20 to-transparent
                   opacity-0 transition duration-700 group-hover:translate-x-[60%] group-hover:opacity-100"
      />

      {/* icon badge (more unique + “pops”) */}
      <span
        aria-hidden="true"
        className="relative mr-2 grid h-7 w-7 place-items-center rounded-full
                   bg-gradient-to-br from-white/25 to-white/5 ring-1 ring-white/25
                   shadow-[0_0_0_1px_rgba(255,255,255,0.10),0_10px_30px_-14px_rgba(56,189,248,0.7)]
                   transition duration-200 group-hover:scale-110 group-hover:ring-white/35"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(56,189,248,0.55),transparent_55%)] opacity-80"
        />
        <svg
          viewBox="0 0 24 24"
          className="relative h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M7 17L17 7" />
          <path d="M10 7h7v7" />
        </svg>
      </span>

      <span className="relative">
        Try our demo
        <span className="ml-2 inline-block opacity-70 transition group-hover:translate-x-0.5 group-hover:opacity-100">
          →
        </span>
      </span>
    </a>
  );
}

const howItWorks = [
  {
    title: "Verify & Sign In",
    accent: "bg-[#1D3557]",
    summary:
      "We create a trusted network by confirming every student and professional is who they say they are.",
    highlight: false,
    details: [
      'Click "Join CoffeeConnex" and choose whether you are a student or a professional mentor.',
      "Students register with a verified .edu or .ca email address and complete a one-click verification link.",
      "Verified students are tagged with their university and year so mentors understand their background.",
      "Professionals sign in with LinkedIn OAuth and can optionally add their company email for extra credibility.",
      "A welcome screen walks both users through a four-step overview with progress dots and approachable language.",
    ],
    callout:
      "From the very first click, CoffeeConnex feels polished, secure, and built specifically for students and mentors.",
  },
  {
    title: "Build Your Profile & Tell Your Story",
    accent: "bg-[#E9C46A]",
    summary:
      "Share motivations, goals, and personality so matches feel human and relevant.",
    highlight: false,
    details: [
      "Students answer a three-question guided flow about why they joined, their dream industry, and what they hope to gain.",
      'Conversational cards offer suggested responses like "I’m exploring career paths in tech" to make it easy to start.',
      "A live Profile Strength bar fills as each question is completed, celebrating momentum.",
      "Professionals mirror the experience by sharing what they want to give back and how they can help.",
      "Before saving, everyone previews how their profile card appears - photo, short bio, and smart tags.",
    ],
    callout:
      "Profiles read like stories, not resumes, giving mentors context to respond faster and with purpose.",
  },
  {
    title: "Choose Your Interests & Industries",
    accent: "bg-[#2A9D8F]",
    summary:
      "Feed the recommendation engine with the topics and people you want to meet.",
    highlight: false,
    details: [
      "Students pick career tracks, conversation topics, and preferred mentor seniority from rich, illustrated lists.",
      "Professionals add the industries they represent, functional roles, and the number of chats they can host each month.",
      "A tooltip explains how these choices improve AI powered matches and response speed.",
    ],
    callout:
      "Personalization happens quietly in the background while students and professionals interact with a simple UI.",
  },
  {
    title: "Smart Matching & Recommendations",
    accent: "bg-[#457B9D]",
    summary:
      "See curated mentor cards ranked by shared context, responsiveness, and goals.",
    highlight: true,
    details: [
      "The dashboard presents scrollable mentor cards showcasing name, role, company, alma mater, and topical tags.",
      "Behind the scenes, the AI engine weighs school overlaps, industry interests, goal alignment, and response history.",
      "Premium students spot gold Priority Match badges and elevated placement so they can act quickly.",
      'Hover states reveal micro previews such as "Usually replies within 24 hours" to set expectations.',
      "A banner highlights weekly refreshes so students know new recommendations are always coming.",
    ],
    callout:
      "Tip: Personalized matches refresh every Monday based on your activity - jump back in to see who’s new.",
  },
  {
    title: "Request a Coffee Chat",
    accent: "bg-[#E76F51]",
    summary:
      "Send thoughtful, structured outreach that mentors appreciate receiving.",
    highlight: false,
    details: [
      'Selecting "Request Chat" opens a split view: mentor profile on the left, guided message composer on the right.',
      'AI prompts draft a friendly intro like "Hi Alex, I’m a third-year student at McGill interested in marketing."',
      "Date and time pickers suggest two to three slots, with an optional note for specific questions.",
      "The Send Request button pulses gold when the message and time slots are ready.",
      'Students see an instant confirmation: "Request sent! You’ll get a notification once they accept."',
    ],
    callout:
      "CoffeeConnex helps students send targeted outreach, increasing mentor response rates.",
  },
  {
    title: "Accept & Confirm the Slot",
    accent: "bg-[#118AB2]",
    summary:
      "Mentors confirm in seconds while CoffeeConnex handles scheduling and logistics.",
    highlight: false,
    details: [
      "Mentors receive a clean notification card with the student’s name, school, and year at a glance.",
      "Accept, Reschedule, and Decline buttons keep decisions simple and respectful.",
      "When accepted, CoffeeConnex auto creates a Zoom or Teams link and sends calendar invites instantly.",
      "Automated reminders go out 24 hours and 1 hour before the chat so no one forgets.",
      'Students see a dashboard tile that flips to "Chat Confirmed" with a teal countdown timer.',
    ],
    callout:
      "No messy email threads. One click to confirm and the platform handles the rest.",
  },
  {
    title: "Have the Chat",
    accent: "bg-[#8ECAE6]",
    summary: "Enjoy a well-earned 30-minute conversation.",
    highlight: false,
    details: [
      "Sessions launch inside the CoffeeConnex frame with embedded Zoom or Teams for a familiar experience.",
      "A timer tracks the session and a subtle toast at 25 minutes encourages wrapping with next steps.",
      "Students can bookmark insights to revisit afterwards, turning conversations into action.",
    ],
    callout:
      "The chat flow feels supportive, not stressful. Students are here to learn and try networking meaningfully.",
  },
  {
    title: "Reflect, Rate & Earn Rewards",
    accent: "bg-[#264653]",
    summary:
      "Capture takeaways, close the feedback loop, and celebrate impact.",
    highlight: false,
    details: [
      "Students jot quick reflections, log next steps, and review AI generated key insights from the transcript.",
      "Follow up options prompt them to connect on LinkedIn or request another session when ready.",
      "Mentors rate preparedness, share feedback, and gain reward points.",
    ],
    callout:
      "Reflection turns every coffee chat into a career building habit, and mentors get recognized for their generosity.",
  },
] as const;

const matchingPipeline = [
  {
    layer: "Layer 1",
    name: "Data Inputs & Profiles",
    description: "We collect student and mentor data to power meaningful matches.",
  },
  {
    layer: "Layer 2",
    name: "Relevance Engine",
    description:
      "We score and distribute mentor recommendations for each student using specialized rulesets built from layer 1.",
  },
  {
    layer: "Layer 3",
    name: "Engagement Optimization",
    description: "We forecast who will respond and keep recommendations fresh.",
  },
  {
    layer: "Layer 4",
    name: "Dynamic Feedback Loop",
    description:
      "Our system continuously improves matches based on real chat outcomes.",
  },
] as const;

const matchingLayers = [
  {
    title: "Layer 1 - Data Inputs & Profiles",
    points: [
      "Student identity, school, major, and graduation year anchor every profile.",
      "Career interests, goals, and motivation statements are captured and used to map to relevant mentors.",
      "Activity signals such as login frequency and request history help the system understand intent and momentum.",
      "Mentor metadata includes company, role, seniority, available topics, availability preferences, and historical response time.",
      "Ratings and feedback are logged to reinforce high quality mentorship experiences.",
    ],
  },
  {
    title: "Layer 2 - Relevance Engine (AI Matching)",
    points: [
      "Eligibility filters ensure students only see mentors who are actively open to connect and under their chat limit.",
      "Contextual filters require overlaps such as industry, function, geography, or shared academic background, with optional keyword matching.",
      "A weighted scoring model blends industry overlap, school affinity, goal similarity, response likelihood, availability, experience alignment, and language fit.",
      "A response prediction layer reorders mentors to emphasize those most likely to reply quickly.",
      "Premium students receive a modest visibility lift and can reach mentors who accept premium only requests.",
    ],
  },
  {
    title: "Layer 3 - Response & Engagement Optimization",
    points: [
      "The system tracks signals such as views, accepts, declines, no response, completed chats, and post chat ratings.",
      "Mentors with strong engagement are surfaced more often; inactive mentors naturally rotate out until they participate again.",
      "Students see higher quality lists because the engine favors mentors proven to deliver great conversations.",
    ],
  },
  {
    title: "Layer 4 - Feedback Loop & Continuous Learning",
    points: [
      "Each chat adds data: duration, satisfaction, reflection keywords, and follow up activity.",
      "Weekly retraining uses this information to refine topic clusters, mentor engagement patterns, and timing suggestions.",
      "As more chats happen, CoffeeConnex becomes sharper at predicting matches that lead to meaningful mentorship.",
    ],
  },
] as const;

const responseSignals = [
  {
    signal: "Viewed",
    description: "Mentor opened the profile",
    impact: "Raises future visibility.",
  },
  {
    signal: "Accepted / Declined",
    description: "Mentor decision",
    impact: "Adjusts mentor engagement score.",
  },
  {
    signal: "Response",
    description: "Request expires after seven days",
    impact:
      "Temporarily raises/lowers match ranking depending on if request hits expiry.",
  },
  {
    signal: "Chat Completed",
    description: "Both participants attend",
    impact: "Strengthens mutual relevance signals.",
  },
  {
    signal: "Positive Rating",
    description: "High post chat feedback",
    impact: "Boosts mentor weighting for similar students.",
  },
] as const;

const studentExperienceHighlights = [
  "Complete your profile and instantly receive recommended mentors with clear match scores.",
  "Each mentor card displays goal tags, industry, and other relevant info at a glance.",
  "Guided request flows make outreach respectful and structured while the list refreshes based on daily activity.",
] as const;

const mentorExperienceHighlights = [
  "Mentors review a dashboard of smartly matched requests aligned to their expertise.",
  "Pre filled acceptance templates keep replies quick while still feeling personable.",
  "Every interaction updates future matches so mentors meet students who value their time.",
] as const;

const fairnessPrinciples = [
  "No single metric dominates the matching score; qualitative factors and diversity balancing remain part of the calculation.",
  "Personally sensitive data such as gender or ethnicity never influence recommendations.",
] as const;

const faqSections = [
  {
    title: "For Students",
    items: [
      {
        question: "What is CoffeeConnex?",
        answer:
          "CoffeeConnex is a student-focused mentorship platform that connects university and college students with verified professionals for structured, 1-on-1 coffee chats. It is designed to make networking accessible, safe, and productive.",
      },
      {
        question: "Who can join?",
        answer:
          "Any student with a verified university or college email (.edu or .ca) can join CoffeeConnex for free. Professionals sign up using LinkedIn to verify their identity and experience.",
      },
      {
        question: "What is included in the free plan?",
        answer:
          "The free plan lets you send up to four mentorship requests per month, schedule video chats with mentors, and access guided question prompts to prepare for your sessions.",
      },
      {
        question: "What do I get with the Student Premium Plan?",
        answer:
          "Student Premium unlocks unlimited chat requests, priority matching with mentors who are most likely to respond, AI career coaching suggestions before and after each chat, early access to events and workshops, and faster mentor response times through visibility boosts.",
      },
      {
        question: "How much does the Premium Plan cost?",
        answer:
          "Student Premium is five dollars per month or fifty dollars per year, saving twenty percent. All funds help reward mentors and keep the platform running sustainably.",
      },
      {
        question: "Do I need to pay to find mentors?",
        answer:
          "No. Mentorship connections are always free to request. Premium simply speeds up your experience and increases match quality.",
      },
      {
        question: "How are mentors verified?",
        answer:
          "All professionals sign in through LinkedIn, and many optionally verify with their company email. We ensure profiles are real before they appear on the platform.",
      },
      {
        question: "How are chats scheduled?",
        answer:
          "Once your request is accepted, CoffeeConnex automatically generates a Zoom or Teams link, sends invites, and reminds both participants twenty four hours and one hour before the chat.",
      },
      {
        question: "Can I get mentorship outside my university?",
        answer:
          "Yes. CoffeeConnex is cross-university and cross-industry, so you can connect with professionals from any school or company.",
      },
      {
        question: "What if a mentor does not respond or cancels?",
        answer:
          "If your request goes unanswered, it expires after seven days and you can send a new one. If a mentor cancels, you receive priority matching to another professional.",
      },
    ],
  },
  {
    title: "For Mentors",
    items: [
      {
        question: "Why should I become a mentor?",
        answer:
          "Mentoring students takes only thirty minutes per chat but can make a lasting impact. You help emerging talent, gain recognition, and earn reward points redeemable for gift cards or donations.",
      },
      {
        question: "How are mentors rewarded?",
        answer:
          "Each completed coffee chat earns you ten points. Every one hundred points can be redeemed for a ten dollar Amazon gift card or donated to charity.",
      },
      {
        question: "How do I schedule and manage chats?",
        answer:
          "Your dashboard shows all requests. You can accept, decline, or reschedule in one click, and CoffeeConnex handles the scheduling logistics automatically.",
      },
    ],
  },
  {
    title: "For Universities & Partners",
    items: [
      {
        question: "Can our school or club partner with CoffeeConnex?",
        answer:
          "Yes. CoffeeConnex offers partnership dashboards for institutions and student clubs to run official mentorship programs and track engagement.",
      },
      {
        question: "Do you provide data or reporting for institutions?",
        answer:
          "Partner dashboards include anonymized engagement data, number of chats completed, and satisfaction scores, which are ideal for career center metrics or funding reports.",
      },
    ],
  },
  {
    title: "General & Security",
    items: [
      {
        question: "Is CoffeeConnex free to use?",
        answer:
          "Yes. There is a free plan for all students and mentors. Paid plans are optional and enhance the experience.",
      },
      {
        question: "How do you protect user privacy?",
        answer:
          "We verify all users and store data securely with encrypted authentication. Conversations are private between the student and mentor.",
      },
      {
        question: "Who can I contact for help?",
        answer:
          "Email support@coffeeconnex.com or visit the in-app Help & Support center.",
      },
    ],
  },
] as const;

const scenarioSteps = [
  "Aisha, a third year computer science student at UBC, selects tech and product management as her focus areas.",
  "CoffeeConnex interprets her motivation about moving into product roles and finds Mark, a product manager at Shopify who studied computer science at Waterloo.",
  "Mark scores highly across industry fit, career goal alignment, and response likelihood, earning a Priority Match badge.",
  "Aisha sends a guided request, Mark replies within a day, and the system reinforces the pattern for future students.",
  "Both Aisha and Mark come out of the conversation feeling like it was worth the time and effort.",
] as const;

export default function HomePage() {
  const [isMatchingOpen, setMatchingOpen] = useState(false);
  const hasEnteredMatchingRef = useRef(false);
  const collapseTimeoutRef = useRef<number | null>(null);

  const handleMatchingCardClick = () => setMatchingOpen(true);

  useEffect(() => {
    if (!isMatchingOpen) return;
    const frame = window.requestAnimationFrame(() => {
      document
        .getElementById("matching-system")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [isMatchingOpen]);

  useEffect(() => {
    if (!isMatchingOpen) {
      hasEnteredMatchingRef.current = false;
      if (collapseTimeoutRef.current !== null) {
        window.clearTimeout(collapseTimeoutRef.current);
        collapseTimeoutRef.current = null;
      }
      return;
    }

    const sectionEl = document.getElementById("matching-system");
    if (!sectionEl) return;

    const clearCollapseTimeout = () => {
      if (collapseTimeoutRef.current !== null) {
        window.clearTimeout(collapseTimeoutRef.current);
        collapseTimeoutRef.current = null;
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (!entry) return;

        if (entry.isIntersecting) {
          hasEnteredMatchingRef.current = true;
          clearCollapseTimeout();
          return;
        }

        if (hasEnteredMatchingRef.current) {
          clearCollapseTimeout();
          collapseTimeoutRef.current = window.setTimeout(() => {
            hasEnteredMatchingRef.current = false;
            setMatchingOpen(false);
          }, 120);
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(sectionEl);
    return () => {
      observer.disconnect();
      clearCollapseTimeout();
    };
  }, [isMatchingOpen]);

  return (
    <main
      id="top"
      className="relative min-h-screen overflow-x-hidden bg-white text-slate-900"
    >
      <StickyPilotBar />

      {/* Header */}
      <header className="fixed top-0 z-40 w-full border-b border-white/10 bg-neutral-950/70 text-white backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-[1120px] items-center justify-between px-6 py-4 md:px-10">
          <Link
            href="#top"
            className="flex items-center gap-3 text-sm font-medium"
            aria-label="Back to top"
          >
            <Image
              src="/favicon-32x32_2.png"
              alt="CoffeeConnex"
              width={30}
              height={30}
              className="rounded-xl"
              priority
            />
            <span className="text-base font-semibold tracking-tight text-white">
              CoffeeConnex
            </span>
          </Link>

          <nav
            className="hidden items-center gap-7 md:flex"
            aria-label="Primary navigation"
          >
            <HeaderLink href="#how">How it works</HeaderLink>
            <HeaderLink href="#audience-experience">For you</HeaderLink>
            <HeaderLink href="#pricing">Pricing</HeaderLink>
            <HeaderLink href="#faq">FAQ</HeaderLink>
          </nav>

          <div className="flex items-center gap-2">
            <DemoCTA />
            <GhostCTA href="#contact">Sign in</GhostCTA>
            <PrimaryCTA href="#contact">Get started</PrimaryCTA>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-neutral-950 text-white">
        <div className="absolute inset-0">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_-10%,rgba(148,163,184,0.22),transparent_55%)]" />
          <div className="pointer-events-none absolute -left-48 top-1/2 h-[520px] w-[520px] rounded-full bg-gradient-to-br from-sky-400/25 to-emerald-400/15 blur-[120px]" />
          <div className="pointer-events-none absolute -right-80 -top-40 h-[640px] w-[640px] rounded-full bg-gradient-to-br from-indigo-500/25 to-purple-500/15 blur-[150px]" />
        </div>

        <div className="relative mx-auto flex w-full max-w-[1120px] flex-col gap-16 px-6 pb-28 pt-36 md:px-10 lg:pt-40">
          <div className="flex flex-col gap-16 lg:grid lg:grid-cols-[minmax(0,0.95fr)_minmax(0,0.75fr)] lg:items-center">
            <div className="max-w-xl">
              <ScrollReveal
                as="h1"
                className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-[58px]"
              >
                <span className="block">Meaningful coffee chats,</span>
                <span className="block text-white/80">
                  without awkward outreach.
                </span>
              </ScrollReveal>

              <ScrollReveal
                as="p"
                delay={120}
                className="mt-6 text-lg leading-relaxed text-white/75 sm:text-xl"
              >
                Verified students connect with verified professionals for
                structured 1-on-1 chats, with scheduling built in. Powered by AI.
              </ScrollReveal>

              <ScrollReveal
                delay={200}
                className="mt-10 flex flex-col gap-3 text-sm sm:flex-row sm:gap-4"
              >
                <PrimaryCTA href="#contact">Join with .edu</PrimaryCTA>
                <GhostCTA href="#contact">Continue with org email</GhostCTA>
              </ScrollReveal>

              <ScrollReveal
                as="ul"
                delay={320}
                className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium uppercase tracking-[0.18em] text-white/60"
              >
                <li>.edu verification</li>
                <li>LinkedIn OAuth</li>
                <li>Teams &amp; Zoom links</li>
                <li>Mentor rewards</li>
              </ScrollReveal>
            </div>

            <ScrollReveal delay={180} className="relative flex justify-center">
              <div className="relative w-full max-w-[420px] overflow-hidden rounded-[36px] bg-white/5 backdrop-blur-md">
                <div className="absolute inset-0 rounded-[36px] border border-white/12" />
                <div className="relative aspect-[5/6] overflow-hidden rounded-[36px]">
                  <NetworkGraphic className="absolute inset-0 h-full w-full opacity-90 mix-blend-screen" />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* How it works */}
      <Section id="how" className="section-sheen">
        <div className="grid gap-16 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1fr)] lg:items-start">
          <div className="lg:sticky lg:top-32">
            <ScrollReveal
              as="h2"
              delay={80}
              className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-[38px]"
            >
              How CoffeeConnex works
            </ScrollReveal>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              A guided flow that makes networking safe, fast, and actually worth
              doing.
            </p>
          </div>

          <div className="grid gap-6">
            {howItWorks.map((step, index) => {
              const baseClasses =
                "group relative block w-full overflow-hidden rounded-3xl border bg-white px-8 py-10 text-left shadow-[0_30px_60px_-40px_rgba(15,23,42,0.35)] transition-transform duration-500 hover:-translate-y-[6px]";
              const highlightClasses = step.highlight
                ? "border-sky-300 bg-gradient-to-br from-white via-sky-50 to-white ring-1 ring-inset ring-sky-200 hover:shadow-[0_35px_70px_-35px_rgba(8,47,73,0.4)]"
                : "border-slate-200";
              const interactiveClasses = step.highlight
                ? "cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                : "";

              const cardContent = (
                <>
                  <div
                    aria-hidden
                    className={`pointer-events-none absolute -right-16 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full blur-2xl transition-opacity duration-500 group-hover:opacity-75 ${
                      step.highlight ? "bg-sky-200/40" : "bg-slate-100"
                    }`}
                  />
                  <div className="relative flex items-start gap-6">
                    <span
                      className={`flex h-12 w-12 flex-none items-center justify-center rounded-full text-lg font-semibold text-white ${
                        step.accent ?? "bg-slate-900"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="flex flex-col gap-4">
                      <div>
                        <h3 className="text-xl font-semibold tracking-tight text-slate-900">
                          {step.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-slate-600">
                          {step.summary}
                        </p>
                      </div>

                      <ul className="space-y-2 text-sm leading-relaxed text-slate-600">
                        {step.details.map((detail) => (
                          <li key={detail} className="flex gap-3">
                            <span className="mt-[6px] h-1.5 w-1.5 flex-none rounded-full bg-slate-400" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>

                      {step.callout ? (
                        <div className="mt-1 rounded-2xl bg-slate-900/5 px-4 py-3 text-xs font-medium text-slate-700">
                          {step.callout}
                        </div>
                      ) : null}

                      {step.highlight ? (
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="inline-flex items-center rounded-full bg-sky-600 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                            Deep dive available
                          </span>
                          <span className="text-xs font-medium text-sky-700">
                            Click to explore the matching system.
                          </span>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </>
              );

              if (step.highlight) {
                return (
                  <ScrollReveal key={step.title} delay={index * 120}>
                    <button
                      type="button"
                      onClick={handleMatchingCardClick}
                      aria-expanded={isMatchingOpen}
                      aria-controls="matching-system"
                      className={`${baseClasses} ${highlightClasses} ${interactiveClasses}`}
                    >
                      {cardContent}
                    </button>
                  </ScrollReveal>
                );
              }

              return (
                <ScrollReveal
                  key={step.title}
                  delay={index * 120}
                  className={`${baseClasses} ${highlightClasses}`}
                >
                  {cardContent}
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </Section>

      {/* Matching system */}
      {isMatchingOpen ? (
        <Section
          id="matching-system"
          className="relative overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#111931] to-[#151d33] text-white"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -left-24 top-1/3 h-96 w-96 rounded-full bg-sky-500/20 blur-[160px]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-emerald-500/10 blur-[140px]"
          />

          <div className="relative flex flex-col gap-14">
            <ScrollReveal as="div" className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-sky-300">
                Stage 4 spotlight
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-[38px]">
                CoffeeConnex Matching System
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-200">
                The matching engine is the heart of the platform: it turns random
                networking into guided, intelligent introductions that feel
                personal and productive.
              </p>
              <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-6 text-sm leading-relaxed text-slate-100">
                <h3 className="text-lg font-semibold text-white">
                  Mission context
                </h3>
                <p className="mt-3">
                  Match the right student with the right professional at the
                  right moment so every coffee chat feels natural, valuable, and
                  worth repeating.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {matchingPipeline.map((stage) => (
                <div
                  key={stage.layer}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5 text-left shadow-[0_25px_60px_-45px_rgba(56,189,248,0.5)]"
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.35em] text-sky-300">
                    {stage.layer}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-white">
                    {stage.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-200">
                    {stage.description}
                  </p>
                </div>
              ))}
            </ScrollReveal>

            <div className="flex flex-col gap-12">
              {matchingLayers.map((layer) => (
                <ScrollReveal
                  key={layer.title}
                  className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8"
                >
                  <h3 className="text-xl font-semibold text-white">
                    {layer.title}
                  </h3>
                  <ul className="space-y-2 text-sm leading-relaxed text-slate-200">
                    {layer.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-sky-400" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
              <h3 className="text-xl font-semibold text-white">
                Response & engagement optimization
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-200">
                Each interaction refines how CoffeeConnex prioritizes mentors and
                requests across the community.
              </p>
              <div className="mt-5 grid gap-4 lg:grid-cols-5">
                {responseSignals.map((signal) => (
                  <div
                    key={signal.signal}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-relaxed text-slate-200"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-300">
                      {signal.signal}
                    </p>
                    <p className="mt-2 font-medium text-white">
                      {signal.description}
                    </p>
                    <p className="mt-2 text-xs text-slate-200/80">
                      {signal.impact}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <ScrollReveal className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
                <h3 className="text-xl font-semibold text-white">
                  User experience - students
                </h3>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-200">
                  {studentExperienceHighlights.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-sky-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </ScrollReveal>

              <ScrollReveal className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
                <h3 className="text-xl font-semibold text-white">
                  User experience - mentors
                </h3>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-200">
                  {mentorExperienceHighlights.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </ScrollReveal>
            </div>

            <ScrollReveal className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
              <h3 className="text-xl font-semibold text-white">
                Data integrity & fairness
              </h3>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-200">
                {fairnessPrinciples.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-sky-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            <ScrollReveal className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
              <h3 className="text-xl font-semibold text-white">
                Example scenario
              </h3>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-200">
                {scenarioSteps.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-amber-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>
        </Section>
      ) : null}

      {/* Audience explorer */}
      <Section id="audience-experience" theme="dark" className="overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-70">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,0.25),transparent_60%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_50%,rgba(192,132,252,0.2),transparent_60%)]" />
        </div>

        <div className="relative z-10 flex flex-col gap-12">
          <ScrollReveal as="div" className="max-w-3xl text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-white/60">
              Experience CoffeeConnex
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-[38px]">
              Built for students. Built with professionals.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/70">
              Pick a view, unpack the experience, and see how the platform adapts.
            </p>
          </ScrollReveal>

          <AudienceExplorer />
        </div>
      </Section>

      {/* Pricing */}
      <Section id="pricing" theme="dark" className="border-t border-white/5">
        <div className="flex flex-col gap-10">
          <ScrollReveal as="div" className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-white/60">
              Pricing & sponsorship
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-[38px]">
              Student plans and organization partnerships
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/70">
              Start free. Upgrade when you want more reach, or partner to support the community.
            </p>
          </ScrollReveal>

          <div className="grid gap-6 lg:grid-cols-3">
            <ScrollReveal className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 text-left shadow-[0_40px_90px_-35px_rgba(15,23,42,0.7)]">
              <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-amber-300/25 blur-3xl" />
              <div className="relative">
                <h3 className="text-xl font-semibold tracking-tight text-white">
                  Students - Free
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  Everything you need to begin.
                </p>
                <ul className="mt-6 space-y-3 text-sm text-white/70">
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-white/50" />
                    Four mentorship requests per month
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-white/50" />
                    Core matching, scheduling, and reminders
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-white/50" />
                    Reflection journal and feedback tracking
                  </li>
                </ul>
                <div className="mt-8">
                  <PrimaryCTA href="#contact">Sign up free</PrimaryCTA>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 text-left shadow-[0_40px_90px_-35px_rgba(15,23,42,0.7)]">
              <div aria-hidden className="pointer-events-none absolute -left-14 -top-24 h-72 w-72 rounded-full bg-indigo-300/25 blur-3xl" />
              <div className="relative">
                <div className="flex items-baseline gap-3">
                  <h3 className="text-xl font-semibold tracking-tight text-white">
                    Students - Premium
                  </h3>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/80">
                    $5/mo
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  More reach, faster responses, and AI guidance.
                </p>
                <ul className="mt-6 space-y-3 text-sm text-white/70">
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-white/50" />
                    Unlimited mentorship requests
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-white/50" />
                    Priority placement and faster mentor responses
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-white/50" />
                    AI guidance before and after each chat
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-white/50" />
                    Early access to workshops and events
                  </li>
                </ul>
                <div className="mt-8">
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center rounded-full bg-amber-300 px-6 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-amber-200 focus:outline-none focus:ring-2 focus:ring-white/30"
                  >
                    Upgrade to Premium
                  </a>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 text-left shadow-[0_40px_90px_-35px_rgba(15,23,42,0.7)]">
              <div aria-hidden className="pointer-events-none absolute -left-20 -bottom-20 h-72 w-72 rounded-full bg-emerald-300/25 blur-3xl" />
              <div className="relative">
                <h3 className="text-xl font-semibold tracking-tight text-white">
                  Organizations
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  Support verified mentorship, showcase your brand, and access insights.
                </p>
                <ul className="mt-6 space-y-3 text-sm text-white/70">
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-white/50" />
                    Employer sponsorships to fund rewards
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-white/50" />
                    University cohort programs with admin dashboards
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-white/50" />
                    Engagement reports and outcome tracking
                  </li>
                </ul>
                <div className="mt-8">
                  <GhostCTA href="#contact">Talk partnerships</GhostCTA>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq" theme="tint">
        <ScrollReveal as="div" className="max-w-3xl text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">
            Frequently asked questions
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-[38px]">
            Answers for students, mentors, and partners
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Pick a category and expand each item to learn more.
          </p>
        </ScrollReveal>

        <div className="grid gap-6 lg:grid-cols-2">
          {faqSections.map((group) => (
            <ScrollReveal
              key={group.title}
              className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white px-6 py-6 shadow-[0_30px_60px_-40px_rgba(15,23,42,0.25)]"
            >
              <h3 className="text-lg font-semibold tracking-tight text-slate-900">
                {group.title}
              </h3>
              <div className="space-y-3">
                {group.items.map((item) => (
                  <details
                    key={item.question}
                    className="group rounded-2xl border border-slate-200/70 bg-white/60 p-4 transition-colors hover:border-slate-300"
                  >
                    <summary className="flex cursor-pointer items-center justify-between gap-4 text-left text-sm font-semibold text-slate-900 outline-none">
                      <span>{item.question}</span>
                      <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-slate-300 text-xs font-bold text-slate-600 transition group-open:rotate-90">
                        +
                      </span>
                    </summary>
                    <div className="mt-3 text-sm leading-relaxed text-slate-600">
                      {item.answer}
                    </div>
                  </details>
                ))}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" className="bg-white">
        <ScrollReveal as="div" className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">
            Join the pilot
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-[38px]">
            Join the pilot
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Tell us who you are. We’ll follow up with next steps for verification,
            scheduling, or sponsorship.
          </p>
        </ScrollReveal>

        <div className="rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-[0_30px_60px_-40px_rgba(15,23,42,0.2)] md:p-10">
          <ContactForm />
        </div>
      </Section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-6 px-6 py-10 text-sm text-slate-600 md:flex-row md:items-center md:justify-between md:px-10">
          <div className="flex items-center gap-3 text-slate-900">
            <Image
              src="/favicon-32x32_2.png"
              alt="CoffeeConnex"
              width={26}
              height={26}
              className="rounded-lg"
            />
            <span className="text-base font-semibold tracking-tight">
              CoffeeConnex
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-5 text-sm">
            <a href="#top">About</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact</a>
            <a href="#top">Privacy</a>
            <a href="#top">Terms</a>
          </div>
          <div className="text-xs text-slate-500">(c) 2025 CoffeeConnex Inc.</div>
        </div>
      </footer>
    </main>
  );
}

