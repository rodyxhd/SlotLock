"use client";

import { motion } from "framer-motion";
import { Check, CalendarDays, Clock, MapPin, Lock } from "lucide-react";

/**
 * Phone mockup showing an appointment confirmation with a green check.
 * Pure presentational component with a subtle float animation.
 */
export function PhoneMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[300px]">
      {/* Soft glow behind the phone (navy-tinted, not patriotic) */}
      <div
        aria-hidden
        className="absolute -inset-6 -z-10 rounded-[3rem] bg-white/10 blur-2xl"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative"
      >
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="rounded-[2.75rem] bg-navy-800 p-2.5 shadow-2xl ring-1 ring-white/10"
        >
          {/* Phone screen */}
          <div className="relative overflow-hidden rounded-[2.25rem] bg-white">
            {/* Status bar */}
            <div className="flex items-center justify-between px-6 pt-3 pb-1 text-[11px] font-medium text-navy/70">
              <span>9:41</span>
              <div className="flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-navy/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-navy/20" />
                <span className="h-2.5 w-4 rounded-sm bg-navy/30" />
              </div>
            </div>

            {/* Notch */}
            <div className="absolute left-1/2 top-2 h-5 w-24 -translate-x-1/2 rounded-full bg-navy-800" />

            {/* Screen content */}
            <div className="px-6 pb-7 pt-6">
              {/* Confirmed label */}
              <div className="text-center">
                <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-emerald-600">
                  Confirmed
                </span>
              </div>

              {/* Green check */}
              <div className="mt-5 flex justify-center">
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.5, ease: "easeOut" }}
                  className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/30"
                >
                  <Check
                    className="h-11 w-11 text-white"
                    strokeWidth={3}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </motion.div>
              </div>

              <h3 className="mt-4 text-center text-lg font-bold text-navy">
                Appointment Locked In
              </h3>
              <p className="mt-1 text-center text-xs text-navy/60">
                SlotLock deposit secured
              </p>

              {/* Details card */}
              <div className="mt-5 rounded-2xl border border-navy/10 bg-navy/[0.03] p-4">
                <DetailRow
                  icon={<CalendarDays className="h-4 w-4 text-navy" />}
                  label="Service"
                  value="Plumbing — Kitchen drain"
                />
                <div className="my-3 h-px bg-navy/10" />
                <DetailRow
                  icon={<Clock className="h-4 w-4 text-navy" />}
                  label="Time"
                  value="Tue, Mar 12 · 9:00 AM"
                />
                <div className="my-3 h-px bg-navy/10" />
                <DetailRow
                  icon={<MapPin className="h-4 w-4 text-navy" />}
                  label="Location"
                  value="Customer home"
                />
              </div>

              {/* Deposit paid badge */}
              <div className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-navy px-4 py-3">
                <Lock className="h-4 w-4 text-white" />
                <span className="text-sm font-semibold text-white">
                  Deposit paid · $25.00
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

function DetailRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm ring-1 ring-navy/5">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-[10px] font-medium uppercase tracking-wide text-navy/50">
          {label}
        </p>
        <p className="truncate text-sm font-semibold text-navy">{value}</p>
      </div>
    </div>
  );
}
