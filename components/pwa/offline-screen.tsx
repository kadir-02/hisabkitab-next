"use client";
import { useEffect, useState } from "react";

export function OfflineScreen() {
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    const check = () => setOffline(!navigator.onLine);
    check();
    window.addEventListener("online", check);
    window.addEventListener("offline", check);
    return () => {
      window.removeEventListener("online", check);
      window.removeEventListener("offline", check);
    };
  }, []);

  if (!offline) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-amber-50 text-center p-6">
      <div className="text-6xl mb-4">📡</div>
      <h2 className="text-xl font-bold text-red-900 mb-2">You're Offline</h2>
      <p className="text-sm text-gray-600 max-w-xs">
        Check your internet connection. Your data will sync once you're back
        online.
      </p>
    </div>
  );
}
