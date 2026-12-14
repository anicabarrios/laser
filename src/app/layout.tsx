import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "./globals.css";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    default: `${site.name} · Custom laser engraving`,
    template: `%s · ${site.name}`,
  },
  description: `${site.name}: custom laser engraving on wood and metal. Upload your design, preview it and order online.`,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#121416",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The inline script adds the "js" class before the first paint, so scroll-reveal
    // animations only hide content when JavaScript is actually running.
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-full">
        <div className="flex min-h-dvh flex-col">{children}</div>
        <RevealOnScroll />
      </body>
    </html>
  );
}
