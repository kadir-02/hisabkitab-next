import { Capacitor } from "@capacitor/core";
import { Haptics } from "@capacitor/haptics";

export async function vibrate(type: "light" | "medium" | "heavy" = "light") {
  if (!Capacitor.isNativePlatform()) return;
  try {
    await Haptics.vibrate({ type });
  } catch {}
}
