import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SlotLock — Lock In Every Appointment. No More No-Shows.",
  description:
    "SlotLock helps independent home service contractors (plumbers, electricians, HVAC, locksmiths) stop no-shows with automatic deposits at booking. Your customers book and pay a deposit by text — you just show up and get paid.",
  keywords: [
    "SlotLock",
    "no-shows",
    "appointment deposit",
    "contractor scheduling",
    "plumber scheduling",
    "electrician booking",
    "HVAC scheduling",
    "locksmith booking",
  ],
  authors: [{ name: "SlotLock" }],
  openGraph: {
    title: "SlotLock — Lock In Every Appointment. No More No-Shows.",
    description:
      "Your customers book and pay a deposit by text — you just show up and get paid.",
    siteName: "SlotLock",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SlotLock — Lock In Every Appointment. No More No-Shows.",
    description:
      "Your customers book and pay a deposit by text — you just show up and get paid.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
