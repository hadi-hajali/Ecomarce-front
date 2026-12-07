import { Link } from "react-router-dom";
import Container from "../ui/Container";

export default function ProductBreadcrumb({ productName }) {
  return (
    <div className="bg-gray-100 py-5">
      <Container>
        <div className="flex items-center gap-2 text-sm">

          <Link to="/" className="text-gray-500 hover:text-black">
            Ecommerce
          </Link>

          <span className="text-gray-400">›</span>

          <Link to="/products" className="text-gray-500 hover:text-black">
            Products
          </Link>

          <span className="text-gray-400">›</span>

          <span className="font-medium">
            {productName}
          </span>

        </div>
      </Container>
    </div>
  );
}