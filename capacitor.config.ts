import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.hisabkitab.app",
  appName: "Hisab Kitab",
  webDir: "public",
  backgroundColor: "#f7f1df",
  server: {
    url: "https://hisabkitab-next.vercel.app",
    androidScheme: "https",
  },
};

export default config;
