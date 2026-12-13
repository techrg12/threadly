import { Link } from "react-router-dom";
import type { ProductCardProps } from "../types/Products";
import { formatPrice } from "../utils/Pricing";
import StarRating from "./StarRatings";

const ProductCard = ({ items }: ProductCardProps) => {
  const { id, image, title, rating, price, originalPrice } = items;

  return (
    <Link to={`/product/${id}`} className="group block w-full">
      <div className="overflow-hidden rounded-[20px] bg-[#F0F0F0]">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="mt-4 flex flex-col gap-2">
        <p className="font-semibold text-black">{title}</p>
        <StarRating rating={rating} showRating />
        <p className="flex items-center gap-2 text-lg font-bold text-black">
          {formatPrice(price)}
          {originalPrice && (
            <span className="text-black/30 line-through">{formatPrice(originalPrice)}</span>
          )}
        </p>
      </div>
    </Link>
  );
};

export default ProductCard;
