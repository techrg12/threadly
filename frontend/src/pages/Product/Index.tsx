import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import Breadcrumbs from "../../common/Breadcrumbs";
import ColorList from "../../common/ColorList";
import Container from "../../common/Container";
import Loader from "../../common/Loader";
import ProductGrid from "../../common/ProductGrid";
import QuantityStepper from "../../common/QuantityStepper";
import SizeList from "../../common/SizeList";
import StarRating from "../../common/StarRatings";
import { useProducts } from "../../hooks/useProducts";
import useCartStore from "../../stores/CartStore";
import useToastStore from "../../stores/ToastStore";
import type { Product } from "../../types/Products";
import { formatPrice } from "../../utils/Pricing";
import SingleProdTab from "./SingleProdTab";

const Details = ({ product }: { product: Product }) => {
  const { id, title, image, price, originalPrice, rating, short_description, colors, sizes } = product;
  const [color, setColor] = useState(colors[0]);
  const [size, setSize] = useState(sizes[0]);
  const [count, setCount] = useState(1);
  const addItem = useCartStore((state) => state.addItem);
  const inCart = useCartStore((state) => state.items.some((item) => item.id === id));
  const toast = useToastStore((state) => state.show);

  const add = () => {
    addItem({ id, title, price, image, count, color, size });
    toast(`${title} added to cart`);
  };

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
      <div className="overflow-hidden rounded-[20px] bg-[#F0F0F0]">
        <img src={image} alt={title} className="aspect-square w-full object-cover" />
      </div>
      <div className="flex flex-col">
        <h1 className="mb-4 text-[28px] font-bold uppercase text-black md:text-[40px]">{title}</h1>
        <StarRating rating={rating} showRating />
        <p className="mt-4 flex items-center gap-3 text-[28px] font-bold">
          <span className="text-black">{formatPrice(price)}</span>
          {originalPrice && (
            <>
              <span className="text-black/30 line-through">{formatPrice(originalPrice)}</span>
              <span className="rounded-full bg-[#FF3333]/10 px-3 py-1 text-sm text-[#FF3333]">
                -{Math.round((1 - price / originalPrice) * 100)}%
              </span>
            </>
          )}
        </p>
        <p className="mb-6 mt-5 text-black/60">{short_description}</p>

        <div className="border-y border-black/10 py-5">
          <p className="mb-4 text-black/60">Select Color:</p>
          <div className="flex flex-wrap gap-4">
            {colors.map((value) => (
              <ColorList key={value} color={value} selected={color === value} onClick={() => setColor(value)} />
            ))}
          </div>
        </div>

        <div className="border-b border-black/10 py-5">
          <p className="mb-4 text-black/60">Choose Size:</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {sizes.map((value) => (
              <SizeList key={value} size={value} selected={size === value} onClick={() => setSize(value)} />
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-6">
          <QuantityStepper value={count} onChange={setCount} />
          <button type="button" onClick={add} className="h-[46px] flex-1 cursor-pointer rounded-full bg-black px-6 text-white">
            Add to Cart
          </button>
          {inCart && (
            <Link to="/cart" className="flex h-[46px] w-full items-center justify-center rounded-full border border-black text-black">
              Go to Cart
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

const SingleProduct = () => {
  const { id } = useParams();
  const { data, isLoading } = useProducts();

  if (isLoading) return <Loader />;

  const product = data?.find((item) => item.id === Number(id));
  if (!product) {
    return (
      <div className="py-24 text-center">
        <h1 className="text-2xl font-bold text-black">Product not found</h1>
        <Link to="/shop" className="mt-4 inline-block underline">Back to shop</Link>
      </div>
    );
  }

  // 4 other products from the same category
  const related = (data ?? [])
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 4);

  return (
    <Container className="mb-20 mt-8">
      <Breadcrumbs current={product.title} />
      {/* key resets the selected options when moving between products */}
      <Details key={product.id} product={product} />
      <div className="mt-16">
        <SingleProdTab key={product.id} product={product} />
      </div>
      <h2 className="mb-10 text-center text-[32px] font-bold uppercase text-black md:text-[40px]">You might also like</h2>
      <ProductGrid products={related} />
    </Container>
  );
};

export default SingleProduct;
