import type { Metadata, Viewport } from "next";
import "./globals.css";
import AppShell from "@/components/AppShell";
import { SWRegister } from "../components/apk/sw-register";
import { OfflineScreen } from "@/components/apk/offline-screen";
import { AppStatusBar } from "@/components/apk/status-bar";
import { TiffinReminders } from "@/components/TiffinReminders";

export const metadata: Metadata = {
  title: "HisabKitab · Tiffin Ledger",
  description: "Track tiffin attendance, pricing and monthly billing",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "HisabKitab",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#f7f1df",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-body">
        <AppShell>
          <TiffinReminders />
          <AppStatusBar />
          <SWRegister />
          <OfflineScreen />
          {children}
        </AppShell>
      </body>
    </html>
  );
}
