import ProductWheel from "@/components/showcase/ProductWheel";
import { homeContent, productsContent } from "@/lib/content";

// Home is just the full-screen product wheel; everything else lives on its
// own page, reached from the menu.
export default function Home() {
  return (
    <main>
      <ProductWheel
        products={productsContent}
        heading={homeContent.heading}
        ringText={homeContent.ringText}
        hint={homeContent.hint}
      />
    </main>
  );
}
