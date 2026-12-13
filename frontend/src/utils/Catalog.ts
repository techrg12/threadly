import type { Product } from "../types/Products";

export const PAGE_SIZE = 9;
export const MAX_PRICE = 500;

export const sortProducts = (products: Product[], sort: string) => {
  const list = [...products]; // copy, because sort() changes the array

  if (sort === "newest") return list.sort((a, b) => b.id - a.id);
  if (sort === "price-low") return list.sort((a, b) => a.price - b.price);
  if (sort === "price-high") return list.sort((a, b) => b.price - a.price);
  return list.sort((a, b) => b.rating - a.rating); // "popular"
};

// Filters come from the URL, e.g. /shop?category=Jeans&max=200
export const filterProducts = (products: Product[], params: URLSearchParams) => {
  const category = params.get("category");
  const style = params.get("style");
  const brand = params.get("brand");
  const color = params.get("color");
  const size = params.get("size");
  const search = params.get("q");
  const onSale = params.get("onsale");
  const maxPrice = Number(params.get("max") || MAX_PRICE);

  return products.filter((product) => {
    if (category && product.category !== category) return false;
    if (style && product.dressStyle !== style) return false;
    if (brand && product.brand !== brand) return false;
    if (color && !product.colors.includes(color)) return false;
    if (size && !product.sizes.includes(size)) return false;
    if (search && !product.title.toLowerCase().includes(search.toLowerCase())) return false;
    if (onSale && !product.originalPrice) return false;
    return product.price <= maxPrice;
  });
};
