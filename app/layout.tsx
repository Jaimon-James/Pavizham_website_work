import type { Metadata } from "next";
import { Big_Shoulders, Karla } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ChatWidget from "@/components/ChatWidget";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const bigShouldersDisplay = Big_Shoulders({
  variable: "--font-big-shoulders-display",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
});

const karla = Karla({
  variable: "--font-karla",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const description =
  "Pavizham rice, grains and wellness foods for Malayalee kitchens, wherever in the world they are.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Pavizham | Grown in Kerala. Trusted in kitchens worldwide.",
    template: "%s | Pavizham",
  },
  description,
  openGraph: {
    title: "Pavizham | Grown in Kerala. Trusted in kitchens worldwide.",
    description,
    url: "/",
    siteName: "Pavizham",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bigShouldersDisplay.variable} ${karla.variable} h-full overflow-x-hidden antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-ink">
        <SiteHeader />
        {children}
        <SiteFooter />
        <ChatWidget />
      </body>
    </html>
  );
}
