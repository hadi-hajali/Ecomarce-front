import { useEffect, useState } from "react";
import Hero from "../components/home/Hero";
import Features from "../components/home/Features";
import ProductSection from "../components/home/ProductSection";
import { getProducts } from "../services/productService";

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch(() => setError(true));
  }, []);

  const bestSelling = products.slice(0, 4);
  const featured = products.filter(
    (product) => product.is_featured
  ).slice(0, 4);

  const latest = [...products].reverse().slice(0, 4);

  return (
    <>
      <Hero />

      <Features />

      <ProductSection
        title="Best Selling"
        subtitle="Our top picks"
        products={bestSelling}
      />

      <ProductSection
        title="Our Products"
        tabs={[
          { label: "Featured", products: featured },
          { label: "Latest", products: latest },
        ]}
      />

      {error && (
        <p className="pb-10 text-center text-sm text-muted">
          Could not load products.
        </p>
      )}
    </>
  );
}