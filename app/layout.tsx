import type { Metadata } from "next";
import { Big_Shoulders, Karla } from "next/font/google";
import "./globals.css";

const bigShouldersDisplay = Big_Shoulders({
  variable: "--font-big-shoulders-display",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
});

const karla = Karla({
  variable: "--font-karla",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Pavizham | Grown in Kerala. Trusted in kitchens worldwide.",
  description:
    "Pavizham rice, grains and wellness foods for Malayalee kitchens, wherever in the world they are.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bigShouldersDisplay.variable} ${karla.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-ink">
        {children}
      </body>
    </html>
  );
}
