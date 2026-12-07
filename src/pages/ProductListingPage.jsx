import { useEffect, useState } from "react";

import Container from "../components/ui/Container";
import ProductGrid from "../components/product/ProductGrid";

import ListingBreadcrumb from "../components/listing/ListingBreadcrumb";
import ProductFilters from "../components/listing/ProductFilters";
import AppliedFilters from "../components/listing/AppliedFilters";
import ListingToolbar from "../components/listing/ListingToolbar";
import Pagination from "../components/listing/Pagination";

import { getProducts } from "../services/productService";

export default function ProductListingPage() {
  const [products, setProducts] = useState([]);
  const [sort, setSort] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);
  const [maxPrice, setMaxPrice] = useState(200);
  const [error, setError] = useState(false);

  const productsPerPage = 9;

  // Get products from backend
  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch(() => setError(true));
  }, []);

  // Filter products by price
  const filteredProducts = products.filter(
    (product) => Number(product.price) <= maxPrice
  );

  // Sort products
  const sortedProducts = [...filteredProducts];

  if (sort === "asc") {
    sortedProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "desc") {
    sortedProducts.sort((a, b) => b.price - a.price);
  }

  if (sort === "latest") {
    sortedProducts.sort(
      (a, b) => new Date(b.created_at) - new Date(a.created_at)
    );
  }

  // Pagination
  const totalPages = Math.ceil(
    sortedProducts.length / productsPerPage
  );

  const startIndex = (currentPage - 1) * productsPerPage;

  const visibleProducts = sortedProducts.slice(
    startIndex,
    startIndex + productsPerPage
  );

  // Applied filters
  const filters = maxPrice < 200
    ? [`Price: $0 - $${maxPrice}`]
    : [];

  function removeFilter() {
    setMaxPrice(200);
    setCurrentPage(1);
  }

  return (
    <>
      <ListingBreadcrumb />

      <Container>
        <div className="flex flex-col gap-8 py-12 md:flex-row">

          {/* Sidebar */}
          <div className="w-full shrink-0 md:w-64">
            <ProductFilters
              maxPrice={maxPrice}
              onPriceChange={(value) => {
                setMaxPrice(value);
                setCurrentPage(1);
              }}
            />
          </div>

          {/* Products */}
          <div className="min-w-0 flex-1">

            <AppliedFilters
              filters={filters}
              onRemove={removeFilter}
            />

            <ListingToolbar
              total={filteredProducts.length}
              sort={sort}
              onSortChange={(value) => {
                setSort(value);
                setCurrentPage(1);
              }}
            />

            {error ? (
              <p>Could not load products.</p>
            ) : visibleProducts.length === 0 ? (
              <p>No products found.</p>
            ) : (
              <ProductGrid products={visibleProducts} />
            )}

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />

          </div>
        </div>
      </Container>
    </>
  );
}