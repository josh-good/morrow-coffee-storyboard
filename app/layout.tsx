import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "One Prompt to Motion — CurveLab Storyboard",
  description: "Eight 1920 × 1080 social scenes showing a one-shot AI design moving into CurveLab.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
