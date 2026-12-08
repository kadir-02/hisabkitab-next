import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.hisabkitab.app",
  appName: "Hisab Kitab",
  webDir: "public",
  server: {
    url: "https://hisabkitab-next.vercel.app",
    androidScheme: "https",
  },
};

export default config;
