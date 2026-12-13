import { Link } from "react-router-dom";
import type { ProductCardProps } from "../types/Products";
import { formatPrice } from "../utils/Pricing";

const ProductCard = ({ items }: ProductCardProps) => {
  const { id, image, title, rating, price, originalPrice } = items;

  return (
    <Link to={`/product/${id}`} className="group block w-full">
      <div className="relative overflow-hidden rounded-2xl bg-surface">
        <img src={image} alt={title} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        {originalPrice && (
          <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-bold text-white">Sale</span>
        )}
      </div>
      <p className="mt-3 truncate font-semibold">{title}</p>
      <div className="mt-1 flex items-center justify-between gap-2">
        <p className="flex flex-wrap items-center gap-x-2">
          <span className="font-bold">{formatPrice(price)}</span>
          {originalPrice && <span className="text-sm text-black/40 line-through">{formatPrice(originalPrice)}</span>}
        </p>
        <span className="text-sm text-black/50">★ {rating}</span>
      </div>
    </Link>
  );
};

export default ProductCard;
