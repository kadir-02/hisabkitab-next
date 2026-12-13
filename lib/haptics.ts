import { Capacitor } from "@capacitor/core";
import { Haptics, ImpactStyle } from "@capacitor/haptics";

export async function vibrate(type: "light" | "medium" | "heavy" = "light") {
  if (!Capacitor.isNativePlatform()) return;
  try {
    const style =
      type === "light"
        ? ImpactStyle.Light
        : type === "medium"
        ? ImpactStyle.Medium
        : ImpactStyle.Heavy;

    await Haptics.impact({ style });
  } catch {}
}
