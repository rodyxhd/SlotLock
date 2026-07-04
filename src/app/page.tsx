import {
  Lock,
  PhoneOff,
  Clock3,
  CalendarX2,
  MessageSquareText,
  CreditCard,
  BellRing,
  Wrench,
  Zap,
  Fan,
  KeyRound,
  Check,
  ArrowRight,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { PhoneMockup } from "@/components/slotlock/phone-mockup";
import { ContactForm } from "@/components/slotlock/contact-form";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Problem />
        <Solution />
        <Audience />
        <Pricing />
        <Testimonials />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Header                                                              */
/* ------------------------------------------------------------------ */

function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/95 backdrop-blur supports-[backdrop-filter]:bg-navy/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5" aria-label="SlotLock home">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 ring-1 ring-white/15">
            <Lock className="h-5 w-5 text-white" strokeWidth={2.25} />
          </span>
          <span className="text-lg font-bold tracking-tight text-white">
            Slot<span className="font-extrabold">Lock</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          <a
            href="#how"
            className="text-sm font-medium text-white/70 transition-colors hover:text-white"
          >
            How it works
          </a>
          <a
            href="#who"
            className="text-sm font-medium text-white/70 transition-colors hover:text-white"
          >
            Who it&apos;s for
          </a>
          <a
            href="#pricing"
            className="text-sm font-medium text-white/70 transition-colors hover:text-white"
          >
            Pricing
          </a>
        </nav>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-navy text-white"
    >
      {/* subtle background texture (navy on navy, not patriotic) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/5 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-8 lg:py-24">
        {/* Left: copy */}
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1">
            {/* single red accent dot — one of the 2 red "details" */}
            <span className="h-1.5 w-1.5 rounded-full bg-flag-red" />
            <span className="text-xs font-medium uppercase tracking-wide text-white/70">
              Appointment deposits, by text
            </span>
          </div>

          <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Lock In Every Appointment.
            <br />
            <span className="text-white">No More No-Shows.</span>
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-white/75 sm:text-xl">
            Your customers book and pay a deposit by text — you just show up
            and get paid.
          </p>

          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Button
              asChild
              size="lg"
              className="h-12 bg-flag-red px-7 text-base font-semibold text-white shadow-lg shadow-flag-red/20 hover:bg-flag-red-600 focus-visible:ring-flag-red/50"
            >
              <a href="#get-started">
                Start Free
                <ArrowRight className="h-5 w-5" />
              </a>
            </Button>
            <p className="text-sm text-white/60">
              Free for your first 5 bookings. No card required.
            </p>
          </div>

          <div className="mt-8 flex items-center gap-5 text-sm text-white/60">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-white/50" />
              No contracts
            </span>
            <span className="h-4 w-px bg-white/15" />
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-4 w-4 text-white/50" />
              Cancel anytime
            </span>
          </div>
        </div>

        {/* Right: phone mockup */}
        <div className="flex justify-center lg:justify-end">
          <PhoneMockup />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Problem                                                             */
/* ------------------------------------------------------------------ */

function Problem() {
  const items: { icon: LucideIcon; text: string }[] = [
    { icon: PhoneOff, text: "You schedule by phone and half don't show up" },
    { icon: Clock3, text: "Hours lost coordinating jobs manually" },
    {
      icon: CalendarX2,
      text: "When they cancel last minute, that slot is gone for good",
    },
  ];

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionEyebrow>The problem</SectionEyebrow>
        <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-navy sm:text-4xl">
          No-shows are draining your week
        </h2>
        <p className="mt-3 max-w-xl text-lg text-navy/60">
          If you run jobs out of a truck, you already know this part.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {items.map(({ icon: Icon, text }) => (
            <div
              key={text}
              className="rounded-2xl border border-navy/10 bg-navy/[0.02] p-6 transition-colors hover:border-navy/20 hover:bg-navy/[0.04]"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-white">
                <Icon className="h-5 w-5" />
              </div>
              <p className="mt-4 text-base font-semibold leading-snug text-navy">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Solution                                                            */
/* ------------------------------------------------------------------ */

function Solution() {
  const steps: { icon: LucideIcon; title: string; desc: string }[] = [
    {
      icon: MessageSquareText,
      title: "Customer texts you and books a time",
      desc: "They pick a slot right from the conversation. No phone tag, no back-and-forth.",
    },
    {
      icon: CreditCard,
      title: "They pay a small deposit automatically",
      desc: "The deposit locks the slot in. You set the amount — we handle the payment.",
    },
    {
      icon: BellRing,
      title: "Reminders 24h and 2h before",
      desc: "They get a nudge so they show up. Cancel late, and the deposit stays with you.",
    },
  ];

  return (
    <section id="how" className="scroll-mt-16 bg-navy/[0.03] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <SectionEyebrow>How it works</SectionEyebrow>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Three steps. That&apos;s it.
          </h2>
          <p className="mt-3 text-lg text-navy/60">
            No app for your customer to download. No software for you to learn.
            It just runs in the background.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={title}
              className="relative rounded-2xl border border-navy/10 bg-white p-7 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-4xl font-extrabold leading-none text-navy/10">
                  {i + 1}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-bold text-navy">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy/60">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Audience (Who it's for)                                             */
/* ------------------------------------------------------------------ */

function Audience() {
  const trades: { icon: LucideIcon; label: string }[] = [
    { icon: Wrench, label: "Plumbers" },
    { icon: Zap, label: "Electricians" },
    { icon: Fan, label: "HVAC techs" },
    { icon: KeyRound, label: "Locksmiths" },
  ];

  return (
    <section id="who" className="scroll-mt-16 bg-navy py-16 text-white sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <SectionEyebrow dark>Who it&apos;s for</SectionEyebrow>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Built for the people who show up
          </h2>
          <p className="mt-3 text-lg text-white/70">
            Solo operators and small crews running home-service jobs across the
            country.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {trades.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex flex-col items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15">
                <Icon className="h-6 w-6 text-white" />
              </div>
              <span className="text-base font-semibold">{label}</span>
            </div>
          ))}
        </div>

        <div className="mt-8 max-w-2xl rounded-2xl border border-white/10 bg-white/5 p-6">
          <p className="text-base leading-relaxed text-white/80">
            If you&apos;re booking by phone or text with no system in place,
            SlotLock fits how you already work. No dispatch software. No
            schedules to maintain. Just fewer empty slots.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Pricing                                                             */
/* ------------------------------------------------------------------ */

function Pricing() {
  const included = [
    "No monthly fee, ever",
    "No contracts — cancel anytime",
    "Automatic deposits at booking",
    "24h and 2h reminder texts",
    "Keep the deposit on late cancels",
  ];

  return (
    <section id="pricing" className="scroll-mt-16 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <SectionEyebrow centered>Pricing</SectionEyebrow>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Free to start. Fair when you grow.
          </h2>
        </div>

        <div className="mt-10 overflow-hidden rounded-3xl border border-navy/10 shadow-sm">
          <div className="bg-navy px-6 py-8 text-center text-white sm:px-10">
            <p className="text-sm font-medium uppercase tracking-wide text-white/60">
              Starter
            </p>
            <div className="mt-3 flex items-end justify-center gap-1">
              <span className="text-6xl font-extrabold tracking-tight">
                $0
              </span>
              <span className="mb-2 text-sm text-white/60">
                for your first 5 bookings
              </span>
            </div>
            <p className="mt-3 text-sm text-white/70">
              Then <span className="font-semibold text-white">3% commission</span> per
              deposit collected. No monthly fee.
            </p>
          </div>

          <div className="bg-white px-6 py-7 sm:px-10">
            <ul className="grid gap-3 sm:grid-cols-2">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  {/* red check — one of the 2 red "details" */}
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-flag-red/10">
                    <Check
                      className="h-3.5 w-3.5 text-flag-red"
                      strokeWidth={3}
                    />
                  </span>
                  <span className="text-sm font-medium text-navy">{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-7 text-center text-sm text-navy/60 sm:text-left">
              First 5 bookings on us. No credit card to get started.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Testimonials (honest placeholder)                                   */
/* ------------------------------------------------------------------ */

function Testimonials() {
  return (
    <section className="bg-navy/[0.03] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <SectionEyebrow>From real contractors</SectionEyebrow>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Stories from the field — coming soon
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-navy/60">
            We&apos;re talking to plumbers, electricians, and HVAC techs right
            now. Real numbers from real crews will live here once we&apos;ve
            earned them. No invented quotes.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="flex min-h-[180px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-navy/15 bg-white/50 p-6 text-center"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-navy/5">
                <span className="text-lg font-bold text-navy/30">“ ”</span>
              </div>
              <p className="mt-3 text-sm font-medium text-navy/40">
                Your story here
              </p>
              <p className="mt-1 text-xs text-navy/30">
                {i === 0
                  ? "Fewer no-shows"
                  : i === 1
                    ? "More paid slots"
                    : "Less time on the phone"}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Final CTA                                                           */
/* ------------------------------------------------------------------ */

function FinalCta() {
  return (
    <section
      id="get-started"
      className="scroll-mt-16 bg-navy py-16 text-white sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        {/* Left: copy */}
        <div className="max-w-lg">
          <SectionEyebrow dark>Get started</SectionEyebrow>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Lock in your first slot in 5 minutes
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white/70">
            Tell us your name and trade. We&apos;ll text you to set up your
            deposit link so your next customer can book and pay in one go.
          </p>

          <ul className="mt-6 space-y-3">
            {[
              "Set up in minutes, not a weekend",
              "Your first 5 bookings are free",
              "We text you — no app to install",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-white/80">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/10">
                  <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />
                </span>
                <span className="text-sm font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: contact form */}
        <div className="lg:justify-self-end lg:w-full lg:max-w-md">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

function SiteFooter() {
  return (
    <footer className="mt-auto bg-navy-800 py-8 text-white/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-white/10">
            <Lock className="h-4 w-4 text-white" strokeWidth={2.25} />
          </span>
          <span className="text-sm font-semibold text-white">SlotLock</span>
        </div>
        <p className="text-xs">
          © {new Date().getFullYear()} SlotLock. Built for contractors who show
          up.
        </p>
        <p className="text-xs text-white/40">
          Made for plumbers, electricians, HVAC &amp; locksmiths.
        </p>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/* Shared bits                                                         */
/* ------------------------------------------------------------------ */

function SectionEyebrow({
  children,
  dark = false,
  centered = false,
}: {
  children: React.ReactNode;
  dark?: boolean;
  centered?: boolean;
}) {
  return (
    <div
      className={
        centered
          ? "flex items-center justify-center gap-2"
          : "inline-flex items-center gap-2"
      }
    >
      {/* second red "detail": short red accent bar */}
      <span className="h-3 w-3 rounded-sm bg-flag-red" aria-hidden />
      <span
        className={
          "text-xs font-semibold uppercase tracking-[0.15em] " +
          (dark ? "text-white/60" : "text-navy/50")
        }
      >
        {children}
      </span>
    </div>
  );
}
