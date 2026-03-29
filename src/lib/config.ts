export const config = {
  appName: "Acme Web App",
  apiUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api",
  environment: process.env.NODE_ENV || "development",
  version: "2.4.1",
  features: {
    darkMode: true,
    notifications: true,
    analytics: process.env.NODE_ENV === "production",
  },
} as const;
