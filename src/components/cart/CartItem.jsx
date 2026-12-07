import { Link } from "react-router-dom";
import { X } from "lucide-react";
import { useCart } from "../../context/CartContext";
import placeholder from "../../assets/placeholder.png";

export default function CartItem({ item }) {
  const { removeFromCart, updateQuantity } = useCart();

  return (
    <div className="flex flex-wrap items-center gap-4 border-b py-6">

      {/* Product Image */}
      <Link to={`/products/${item.id}`}>
        <div className="size-20 overflow-hidden rounded bg-gray-100">
          <img
            src={item.image || placeholder}
            alt={item.name}
            className="h-full w-full object-cover"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = placeholder;
            }}
          />
        </div>
      </Link>

      {/* Product Information */}
      <div className="flex-1">
        <Link
          to={`/products/${item.id}`}
          className="text-sm font-medium hover:underline"
        >
          {item.name}
        </Link>

        <p className="mt-2 text-sm text-gray-500">
          ${Number(item.price).toFixed(2)}
        </p>
      </div>

      {/* Quantity */}
      <div className="inline-flex items-center rounded border">

        <button
          className="px-3 py-2 disabled:opacity-40"
          disabled={item.quantity <= 1}
          onClick={() =>
            updateQuantity(item.id, item.quantity - 1)
          }
        >
          -
        </button>

        <span className="px-3 text-sm">
          {item.quantity}
        </span>

        <button
          className="px-3 py-2 disabled:opacity-40"
          disabled={item.quantity >= item.stock}
          onClick={() =>
            updateQuantity(item.id, item.quantity + 1)
          }
        >
          +
        </button>

      </div>

      {/* Total Price */}
      <p className="text-sm font-medium">
        ${(Number(item.price) * item.quantity).toFixed(2)}
      </p>

      {/* Remove Product */}
      <button
        className="rounded bg-gray-100 p-2 hover:bg-gray-200"
        onClick={() => removeFromCart(item.id)}
        aria-label={`Remove ${item.name}`}
      >
        <X size={16} />
      </button>

    </div>
  );
}