import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MenuCalc – Auto-Calculate Calories for Restaurant Menus",
  description: "ML-powered calorie estimation and FDA-compliant nutrition labels for independent restaurant owners. Powered by USDA ingredient data."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="3d78b5d2-4145-4ce5-ab47-5a888343dfe3"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
