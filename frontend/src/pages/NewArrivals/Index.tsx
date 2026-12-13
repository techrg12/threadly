import { useState } from "react";
import Breadcrumbs from "../../common/Breadcrumbs";
import Container from "../../common/Container";
import Loader from "../../common/Loader";
import ProductGrid from "../../common/ProductGrid";
import { useProducts } from "../../hooks/useProducts";
import { sortProducts } from "../../utils/Catalog";

const NewArrivals = () => {
  const { data, isLoading } = useProducts();
  const [sort, setSort] = useState("newest");

  if (isLoading) return <Loader label="Loading New Arrivals..." />;

  // latest 12 products, then sorted as the user chooses
  const latest = sortProducts(data ?? [], "newest").slice(0, 12);

  return (
    <Container className="py-10">
      <Breadcrumbs current="New Arrivals" />
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-neutral-100 pb-6">
        <h1 className="text-4xl font-extrabold uppercase text-black">New Arrivals</h1>
        <select
          aria-label="Sort by"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="cursor-pointer rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm text-black"
        >
          <option value="newest">Newest First</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="popular">Top Rated</option>
        </select>
      </div>
      <ProductGrid products={sortProducts(latest, sort)} />
    </Container>
  );
};

export default NewArrivals;
