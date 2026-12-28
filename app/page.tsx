import ProductWheel, { type WheelCategory } from "@/components/showcase/ProductWheel";
import { productsIn } from "@/lib/catalog";
import { homeContent, productCategories } from "@/lib/content";

// Home is just the full-screen product wheel, one category at a time;
// everything else lives on its own page, reached from the menu.
export default function Home() {
  const categories: WheelCategory[] = productCategories
    .map((category) => ({
      slug: category.slug,
      name: category.name,
      shortName: category.shortName,
      products: productsIn(category.slug),
    }))
    .filter((category) => category.products.length > 0);

  return (
    <main>
      <ProductWheel
        categories={categories}
        heading={homeContent.heading}
        ringText={homeContent.ringText}
        hint={homeContent.hint}
        categoriesLabel={homeContent.categoriesLabel}
      />
    </main>
  );
}
