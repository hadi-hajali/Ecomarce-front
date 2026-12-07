import { Link } from "react-router-dom";
import placeholder from "../../assets/placeholder.png";

const formatPrice = (value) => `$${Number(value).toFixed(2)}`;

export default function ProductCard({ product }) {
  const { id, name, category, price, oldPrice, image } = product;

  return (
    <Link to={`/products/${id}`} className="block">
      <article>
        <div className="flex aspect-square items-center justify-center overflow-hidden rounded-md bg-surface">

          <img
            src={image || placeholder}
            alt={name}
            className="h-full w-full object-cover"
            onError={(e) => {
              e.currentTarget.src = placeholder;
            }}
          />

        </div>

        <h3 className="mt-3 truncate text-sm font-medium">
          {name}
        </h3>

        <div className="mt-2 flex items-center gap-2 text-xs">

          {category && (
            <span className="rounded bg-surface px-2 py-1 text-muted">
              {category}
            </span>
          )}

          <span className="font-medium">
            {formatPrice(price)}
          </span>

          {oldPrice && (
            <span className="text-muted line-through">
              {formatPrice(oldPrice)}
            </span>
          )}

        </div>
      </article>
    </Link>
  );
}