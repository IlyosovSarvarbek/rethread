import type { Metadata } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/manrope";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "@fontsource/space-mono/latin-400.css";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import "./globals.css";
import "@/components/layout/layout.css";

export const metadata: Metadata = {
  title: { default: "RE:THREAD — Give old things a new story", template: "%s — RE:THREAD" },
  description: "A creative clothing upcycling studio for reclaimed fashion, personalized garments and hands-on workshops.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="antialiased">
        <a href="#content" className="skip button">Skip to content</a>
        <Header />
        <main id="content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
