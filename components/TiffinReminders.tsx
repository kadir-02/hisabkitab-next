"use client";

import { useEffect } from "react";
import { Capacitor } from "@capacitor/core";
import { LocalNotifications } from "@capacitor/local-notifications";

export function TiffinReminders() {
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    const setup = async () => {
      const perm = await LocalNotifications.requestPermissions();
      if (!perm.display) return;

      await LocalNotifications.schedule({
        notifications: [
          {
            id: 1,
            title: "🍱 Lunch Tiffin Time",
            body: "Add your lunch tiffin attendance",
            sound: "default",
            schedule: { on: { hour: 12, minute: 30 } },
          },
          {
            id: 2,
            title: "🍽️ Dinner Tiffin Time",
            body: "Add your dinner tiffin attendance",
            sound: "default",
            schedule: { on: { hour: 21, minute: 15 } },
          },
        ],
      });
    };

    setup().catch((err) => console.error("Notification setup:", err));
  }, []);

  return null;
}
