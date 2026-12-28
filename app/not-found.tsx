import Link from "next/link";
import PageHero from "@/components/PageHero";
import SiteFooter from "@/components/SiteFooter";

export default function NotFound() {
  return (
    <>
      <main>
        <PageHero eyebrow="Page not found" title="Not here" intro="This page isn't in our pantry. Try one of these instead." />
        <p className="flex flex-wrap justify-center gap-3 px-5 pb-24">
          <Link href="/" className="pv-btn">
            Home
          </Link>
          <Link href="/products" className="pv-btn pv-btn-outline">
            Our products
          </Link>
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
