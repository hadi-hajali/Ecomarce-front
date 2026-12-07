import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import CartItem from "./CartItem";

export default function CartList() {
  const { cartItems } = useCart();

  return (
    <section>

      <h2 className="mb-6 border-b pb-4 text-xl font-semibold">
        Your cart
      </h2>

      {cartItems.length === 0 ? (
        <div className="py-12 text-center">
          <p className="mb-4 text-gray-500">
            Your cart is empty.
          </p>

          <Link
            to="/products"
            className="text-sm font-medium underline"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        cartItems.map((item) => (
          <CartItem key={item.id} item={item} />
        ))
      )}

    </section>
  );
}