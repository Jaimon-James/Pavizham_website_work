import type { Metadata } from "next";
import { Karla, Marcellus, Noto_Serif_Malayalam } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import ChatWidget from "@/components/ChatWidget";
import { siteConfig } from "@/lib/content";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const marcellus = Marcellus({
  variable: "--font-marcellus",
  subsets: ["latin"],
  weight: "400",
});

const notoSerifMalayalam = Noto_Serif_Malayalam({
  variable: "--font-noto-serif-malayalam",
  subsets: ["malayalam"],
  weight: ["400", "600"],
});

const karla = Karla({
  variable: "--font-karla",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Pavizham | Grown in Kerala. Trusted in kitchens worldwide.",
    template: "%s | Pavizham",
  },
  description: siteConfig.description,
  openGraph: {
    title: "Pavizham | Grown in Kerala. Trusted in kitchens worldwide.",
    description: siteConfig.description,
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
      className={`${marcellus.variable} ${notoSerifMalayalam.variable} ${karla.variable} h-full overflow-x-hidden antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        {children}
        <ChatWidget />
      </body>
    </html>
  );
}
