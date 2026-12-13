"use client";

import { useEffect } from "react";
import { Capacitor } from "@capacitor/core";
import { StatusBar, Style, Animation } from "@capacitor/status-bar";
import { App as CapacitorApp } from "@capacitor/app";

export function AppStatusBar() {
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    const configure = async () => {
      try {
        await StatusBar.setBackgroundColor({ color: "#f7f1df" });
        await StatusBar.setStyle({ style: Style.Dark });
        await StatusBar.show({ animation: Animation.None });
      } catch (error) {
        console.error("Status bar error:", error);
      }
    };

    configure();

    // Re-apply when app comes back to foreground
    const handler = CapacitorApp.addListener("appStateChange", (state) => {
      if (state.isActive) configure();
    });

    return () => {
      handler.then((h) => h.remove());
    };
  }, []);

  return null;
}
