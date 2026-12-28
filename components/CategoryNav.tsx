import Link from "next/link";
import { categoryHref, productsIn } from "@/lib/catalog";
import { productCategories } from "@/lib/content";

// Row of links to every product category, with the current one marked.
export default function CategoryNav({ current }: { current?: string }) {
  return (
    <nav className="pv-cat-nav" aria-label="Product categories">
      <ul>
        {productCategories
          .filter((category) => productsIn(category.slug).length > 0)
          .map((category) => (
            <li key={category.slug}>
              <Link
                href={categoryHref(category)}
                className="pv-cat-link"
                aria-current={category.slug === current ? "page" : undefined}
              >
                {category.name}
              </Link>
            </li>
          ))}
      </ul>
    </nav>
  );
}
