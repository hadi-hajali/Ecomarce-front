import { Link } from "react-router-dom";
import Container from "../ui/Container";

export default function CartBreadcrumb() {
  return (
    <div className="bg-gray-100 py-5">
      <Container>

        <h1 className="mb-3 text-2xl font-semibold">
          Cart
        </h1>

        <div className="flex items-center gap-2 text-sm">

          <Link to="/" className="text-gray-500 hover:text-black">
            Ecommerce
          </Link>

          <span className="text-gray-400">›</span>

          <span className="font-medium">Cart</span>

        </div>

      </Container>
    </div>
  );
}