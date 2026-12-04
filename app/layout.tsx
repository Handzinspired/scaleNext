import type { Metadata } from "next";
import "./globals.css";
import Header from "./ui";
import Footer from "./footer";
import { ScrollReveal } from "./scroll-reveal";
export const metadata: Metadata = {
  title: "ScaleNext | The Business Growth Infrastructure for Africa",
  description: "ScaleNext helps African micro and small businesses identify what is holding them back, connect with the right expertise, put practical solutions into action, and track progress.",
  icons: { icon: "/scalenext-icon.png" }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><ScrollReveal /><a className="skip-link" href="#main-content">Skip to content</a><Header /><div id="main-content" tabIndex={-1}>{children}</div><Footer /></body></html>;
}
