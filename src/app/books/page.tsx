import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { ProductCard } from "@/components/cards/ProductCard";
import { buildMetadata } from "@/lib/seo";
import { bookProducts } from "@/lib/content/products";

export const metadata = buildMetadata({
  title: "Books",
  description: "Shop Little Twin Adventures children’s books, bundles, and printable activities (coming soon).",
  path: "/books"
});

export default function BooksPage() {
  return (
    <div className="py-12 sm:py-16">
      <Container>
        <SectionHeading
          title="Children’s Books"
          subtitle="A polished little bookstore for cozy storytime — with Stripe Checkout placeholders ready for later."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {bookProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </div>
  );
}

