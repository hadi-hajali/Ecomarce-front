import ProductGrid from "../product/ProductGrid";

export default function RelatedProducts({ products = [] }) {
  if (products.length === 0) {
    return null;
  }

  return (
    <section className="py-16">

      <div className="mb-10 text-center">
        <h2 className="text-2xl font-semibold">
          You might also like
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          SIMILAR PRODUCTS
        </p>
      </div>

      <ProductGrid products={products} />

    </section>
  );
}