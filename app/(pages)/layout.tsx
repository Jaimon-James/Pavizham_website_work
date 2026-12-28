import SiteFooter from "@/components/SiteFooter";

// Inner pages (everything except the full-screen home) end with the footer.
export default function PagesLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      {children}
      <SiteFooter />
    </>
  );
}
