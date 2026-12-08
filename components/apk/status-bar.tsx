"use client";

import { useEffect } from "react";
import { Capacitor } from "@capacitor/core";
import { StatusBar, Style, Animation } from "@capacitor/status-bar";

export function AppStatusBar() {
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    const configure = async () => {
      try {
        // Cream background matching HisabKitab
        await StatusBar.setBackgroundColor({
          color: "#f7f1df",
        });

        // Dark icons and text
        await StatusBar.setStyle({
          style: Style.Dark,
        });

        // Keep status bar visible
        await StatusBar.show({
          animation: Animation.None,
        });
      } catch (error) {
        console.error("Status bar error:", error);
      }
    };

    configure();
  }, []);

  return null;
}
