import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SYBANO AI",
  description: "Your intelligent innovation partner.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
