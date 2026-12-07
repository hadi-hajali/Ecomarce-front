import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import Button from "../ui/Button";

export default function OrderSummary() {
  const { cartTotal, cartItems } = useCart();

  const shipping = 0;
  const tax = 0;

  const total = cartTotal + shipping + tax;

  return (
    <aside className="rounded-md border border-gray-200 p-6">

      <h2 className="mb-8 text-lg font-semibold">
        Order Summary
      </h2>

      <div className="space-y-4 text-sm">

        {/* Subtotal */}
        <div className="flex justify-between">
          <span className="text-gray-500">Subtotal</span>
          <span>${cartTotal.toFixed(2)}</span>
        </div>

        {/* Shipping */}
        <div className="flex justify-between">
          <span className="text-gray-500">Shipping</span>
          <span>Free</span>
        </div>

        {/* Tax */}
        <div className="flex justify-between">
          <span className="text-gray-500">Tax</span>
          <span>${tax.toFixed(2)}</span>
        </div>

        {/* Total */}
        <div className="flex justify-between border-t pt-5 font-semibold">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>

      </div>

      {/* Checkout */}
      <Button
        className="mt-8 w-full"
        disabled={cartItems.length === 0}
      >
        Checkout
      </Button>

      {/* Continue Shopping */}
      <Link
        to="/products"
        className="mt-5 block text-center text-sm underline"
      >
        Continue Shopping
      </Link>

    </aside>
  );
}