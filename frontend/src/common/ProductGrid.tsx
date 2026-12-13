import type { Product } from "../types/Products";
import ProductCard from "./ProductCard";

const ProductGrid = ({ products, className = "lg:grid-cols-4" }: { products: Product[]; className?: string }) => (
  <div className={`grid w-full grid-cols-2 gap-x-4 gap-y-8 md:gap-x-5 ${className}`}>
    {products.map((item) => (
      <ProductCard items={item} key={item.id} />
    ))}
  </div>
);

export default ProductGrid;
