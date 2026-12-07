import { Link } from "react-router-dom";
import Container from "../ui/Container";

export default function ListingBreadcrumb() {
  return (
    <div className="bg-gray-100 py-5">
      <Container>
        <div className="flex items-center gap-2 text-sm">

          <Link to="/" className="text-gray-500 hover:text-black">
            Ecommerce
          </Link>

          <span className="text-gray-400">›</span>

          <span className="font-medium">Products</span>

        </div>
      </Container>
    </div>
  );
}