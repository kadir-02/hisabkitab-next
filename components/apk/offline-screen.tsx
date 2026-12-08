"use client";

import { useEffect, useState } from "react";
import { Capacitor } from "@capacitor/core";
import { Network } from "@capacitor/network";

export function OfflineScreen() {
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    let mounted = true;
    let networkListener: { remove: () => Promise<void> } | undefined;

    const setup = async () => {
      try {
        if (Capacitor.isNativePlatform()) {
          // Android APK: Native network detection
          const status = await Network.getStatus();

          if (mounted) {
            setOffline(!status.connected);
          }

          networkListener = await Network.addListener(
            "networkStatusChange",
            (status) => {
              if (mounted) {
                setOffline(!status.connected);
              }
            },
          );
        } else {
          // Browser / PWA: Browser network detection
          const check = () => {
            if (mounted) {
              setOffline(!navigator.onLine);
            }
          };

          check();

          window.addEventListener("online", check);
          window.addEventListener("offline", check);

          return () => {
            window.removeEventListener("online", check);
            window.removeEventListener("offline", check);
          };
        }
      } catch (error) {
        console.error("Network detection failed:", error);
      }
    };

    let browserCleanup: (() => void) | undefined;

    setup().then((cleanup) => {
      browserCleanup = cleanup;
    });

    return () => {
      mounted = false;
      browserCleanup?.();
      networkListener?.remove();
    };
  }, []);

  if (!offline) return null;

  return (
    <div className="fixed inset-0 z-[999999] flex flex-col items-center justify-center bg-amber-50 text-center p-6">
      <div className="text-6xl mb-4">📡</div>

      <h2 className="text-xl font-bold text-red-900 mb-2">You're Offline</h2>

      <p className="text-sm text-gray-600 max-w-xs">
        Check your internet connection. Your data will sync once you're back
        online.
      </p>
    </div>
  );
}
