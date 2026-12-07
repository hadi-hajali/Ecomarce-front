import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import Container from "../components/ui/Container";

import ProductBreadcrumb from "../components/product-details/ProductBreadcrumb";
import ProductImage from "../components/product-details/ProductImage";
import ProductInfo from "../components/product-details/ProductInfo";
import ProductDescription from "../components/product-details/ProductDescription";
import RelatedProducts from "../components/product-details/RelatedProducts";

import {
  getProductById,
  getProducts,
} from "../services/productService";

export default function ProductDetailsPage() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Get product details and related products
  useEffect(() => {
    let active = true;

    setLoading(true);
    setError(false);
    setRelatedProducts([]);

    getProductById(id)
      .then((data) => {
        if (active) setProduct(data);
      })
      .catch(() => {
        if (active) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    getProducts()
      .then((data) => {
        if (active) {
          setRelatedProducts(
            data
              .filter((item) => String(item.id) !== String(id))
              .slice(0, 4)
          );
        }
      })
      .catch(() => {
        if (active) setRelatedProducts([]);
      });

    return () => {
      active = false;
    };
  }, [id]);

  // Loading
  if (loading) {
    return (
      <Container className="py-16">
        <p>Loading product...</p>
      </Container>
    );
  }

  // Error
  if (error || !product) {
    return (
      <Container className="py-16">
        <p>Product not found.</p>
      </Container>
    );
  }

  return (
    <>
      <ProductBreadcrumb productName={product.name} />

      <Container>

        {/* Product Image and Information */}
        <div className="grid gap-12 py-10 md:grid-cols-2">

          <ProductImage
            image={product.image}
            name={product.name}
          />

          <ProductInfo
            key={product.id}
            product={product}
          />

        </div>

        {/* Product Description */}
        <ProductDescription
          description={product.description}
        />

        {/* Related Products */}
        <RelatedProducts products={relatedProducts} />

      </Container>
    </>
  );
}