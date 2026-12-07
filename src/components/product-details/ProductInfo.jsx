import { useState } from "react";
import Button from "../ui/Button";
import { useCart } from "../../context/CartContext";

export default function ProductInfo({ product }) {
  const [quantity, setQuantity] = useState(1);

  const { addToCart } = useCart();

  return (
    <div className="space-y-6">

      {/* Product Name */}
      <h1 className="text-3xl font-semibold">
        {product.name}
      </h1>

      {/* Price */}
      <p className="text-2xl font-medium">
        ${Number(product.price).toFixed(2)}
      </p>

      {/* Stock */}
      <p className="text-sm text-gray-500">
        {product.stock > 0
          ? `In Stock - ${product.stock} available`
          : "Out of Stock"}
      </p>

      {/* Quantity */}
      <div>
        <h3 className="mb-3 text-sm font-medium">
          QUANTITY
        </h3>

        <div className="inline-flex items-center rounded border">

          <button
            className="px-4 py-2"
            disabled={quantity <= 1}
            onClick={() => setQuantity(quantity - 1)}
          >
            -
          </button>

          <span className="px-4">
            {quantity}
          </span>

          <button
            className="px-4 py-2"
            disabled={quantity >= product.stock}
            onClick={() => setQuantity(quantity + 1)}
          >
            +
          </button>

        </div>
      </div>

      {/* Add to Cart */}
      <Button
        className="w-full"
        disabled={Number(product.stock) <= 0}
        onClick={() => addToCart(product, quantity)}
      >
        Add to cart
      </Button>

    </div>
  );
}