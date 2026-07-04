"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Check, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const TRADES = [
  "Plumber",
  "Electrician",
  "HVAC",
  "Locksmith",
  "Other",
] as const;

const schema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name."),
  trade: z.string().min(1, "Please select your trade."),
  phone: z
    .string()
    .trim()
    .refine((v) => v.replace(/\D/g, "").length >= 7, {
      message: "Please enter a valid phone number.",
    }),
});

type FormValues = z.infer<typeof schema>;

export function ContactForm({ className }: { className?: string }) {
  const { toast } = useToast();
  const [done, setDone] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", trade: "", phone: "" },
  });

  const tradeValue = watch("trade");

  async function onSubmit(values: FormValues) {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.ok) {
        throw new Error(data?.error || "Request failed.");
      }

      toast({
        title: "You're on the list",
        description: "We'll text you to lock in your first slot.",
      });
      setDone(true);
      reset();
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Something went wrong.";
      toast({
        variant: "destructive",
        title: "Couldn't submit",
        description: message,
      });
    }
  }

  if (done) {
    return (
      <div
        className={cn(
          "flex flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/5 p-8 text-center",
          className
        )}
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/30">
          <Check className="h-8 w-8 text-white" strokeWidth={3} />
        </div>
        <h3 className="mt-4 text-xl font-bold text-white">
          Thanks — we'll be in touch
        </h3>
        <p className="mt-2 max-w-sm text-sm text-white/70">
          Expect a text shortly. We'll get your first slot locked in within
          5 minutes.
        </p>
        <Button
          type="button"
          variant="ghost"
          onClick={() => setDone(false)}
          className="mt-5 text-white/70 hover:bg-white/10 hover:text-white"
        >
          Submit another
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className={cn(
        "rounded-2xl border border-white/15 bg-white/5 p-6 sm:p-7",
        className
      )}
    >
      <div className="space-y-4">
        {/* Name */}
        <div className="space-y-1.5">
          <label
            htmlFor="sl-name"
            className="text-sm font-medium text-white/90"
          >
            Your name
          </label>
          <Input
            id="sl-name"
            autoComplete="name"
            placeholder="e.g. Mike Reynolds"
            className={cn(
              "h-11 border-white/20 bg-white text-navy placeholder:text-navy/40 focus-visible:border-white focus-visible:ring-white/30",
              errors.name && "border-flag-red focus-visible:ring-flag-red/40"
            )}
            {...register("name")}
          />
          {errors.name && (
            <p className="text-xs text-flag-red">{errors.name.message}</p>
          )}
        </div>

        {/* Trade */}
        <div className="space-y-1.5">
          <label
            htmlFor="sl-trade"
            className="text-sm font-medium text-white/90"
          >
            Your trade
          </label>
          <Select
            value={tradeValue}
            onValueChange={(v) => setValue("trade", v, { shouldValidate: true })}
          >
            <SelectTrigger
              id="sl-trade"
              className={cn(
                "h-11 w-full border-white/20 bg-white text-navy data-[placeholder]:text-navy/40 focus-visible:border-white focus-visible:ring-white/30 [&_svg]:text-navy/50",
                errors.trade && "border-flag-red focus-visible:ring-flag-red/40"
              )}
            >
              <SelectValue placeholder="Select your trade" />
            </SelectTrigger>
            <SelectContent className="bg-white text-navy">
              {TRADES.map((t) => (
                <SelectItem key={t} value={t}>
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.trade && (
            <p className="text-xs text-flag-red">{errors.trade.message}</p>
          )}
        </div>

        {/* Phone */}
        <div className="space-y-1.5">
          <label
            htmlFor="sl-phone"
            className="text-sm font-medium text-white/90"
          >
            Mobile number
          </label>
          <Input
            id="sl-phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="(555) 123-4567"
            className={cn(
              "h-11 border-white/20 bg-white text-navy placeholder:text-navy/40 focus-visible:border-white focus-visible:ring-white/30",
              errors.phone && "border-flag-red focus-visible:ring-flag-red/40"
            )}
            {...register("phone")}
          />
          {errors.phone && (
            <p className="text-xs text-flag-red">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="mt-5 h-12 w-full bg-flag-red text-base font-semibold text-white hover:bg-flag-red-600 focus-visible:ring-flag-red/50"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Locking it in…
          </>
        ) : (
          "Lock in my first slot"
        )}
      </Button>

      <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-white/55">
        <ShieldCheck className="h-3.5 w-3.5" />
        We'll text you. No spam, no contracts.
      </p>
    </form>
  );
}
