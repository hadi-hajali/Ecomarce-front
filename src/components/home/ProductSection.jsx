import { useState } from "react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import ProductGrid from "../product/ProductGrid";

export default function ProductSection({ title, subtitle, products = [], tabs }) {
  const [active, setActive] = useState(0);
  const visible = tabs ? tabs[active].products : products;

  return (
    <section className="py-16">
      <Container>
        {tabs ? (
          <div role="tablist" className="mb-8 flex justify-center gap-6 text-sm">
            {tabs.map((tab, i) => (
              <button
                key={tab.label}
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                className={`border-b-2 pb-1 transition-colors ${
                  i === active ? "border-ink text-ink" : "border-transparent text-muted hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        ) : (
          <div className="mb-8">
            <SectionHeading title={title} subtitle={subtitle} />
          </div>
        )}

        {visible.length > 0 ? (
          <ProductGrid products={visible} />
        ) : (
          <p className="text-center text-sm text-muted">No products to show yet.</p>
        )}
      </Container>
    </section>
  );
}