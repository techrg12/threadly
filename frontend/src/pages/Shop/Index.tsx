import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Breadcrumbs from "../../common/Breadcrumbs";
import Container from "../../common/Container";
import Loader from "../../common/Loader";
import ProductFilter from "../../common/ProductFilter";
import ProductGrid from "../../common/ProductGrid";
import { useProducts } from "../../hooks/useProducts";
import { filterProducts, PAGE_SIZE, sortProducts } from "../../utils/Catalog";

const Shop = () => {
  const { data, isLoading, isError } = useProducts();
  const [params, setParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);

  if (isLoading) return <Loader />;
  if (isError || !data) return <p className="py-20 text-center">Could not load products. Please refresh.</p>;

  const sort = params.get("sort") || "popular";
  const results = sortProducts(filterProducts(data, params), sort);

  // Pagination: show only PAGE_SIZE products at a time
  const totalPages = Math.ceil(results.length / PAGE_SIZE);
  const page = Number(params.get("page")) || 1;
  const visible = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1);

  const changeSort = (value: string) => {
    params.set("sort", value);
    params.delete("page");
    setParams(params);
  };

  const changePage = (value: number) => {
    params.set("page", String(value));
    setParams(params);
    window.scrollTo(0, 0);
  };

  return (
    <Container className="mb-20 mt-6">
      <Breadcrumbs current="Shop" />
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-4">
        <aside className={showFilters ? "block" : "hidden lg:block"}>
          <ProductFilter products={data} />
        </aside>

        <div className="lg:col-span-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="stitch text-[32px] font-bold text-black">Shop</h1>
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <span className="text-black/60">{results.length} products found</span>
              <select
                aria-label="Sort by"
                value={sort}
                onChange={(e) => changeSort(e.target.value)}
                className="cursor-pointer rounded-full border border-black/10 bg-white px-4 py-2 font-medium text-black"
              >
                <option value="popular">Most Popular</option>
                <option value="newest">Newest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
              <button
                type="button"
                onClick={() => setShowFilters((v) => !v)}
                className="rounded-full bg-black px-4 py-2 font-medium text-white lg:hidden"
              >
                {showFilters ? "Hide filters" : "Filters"}
              </button>
            </div>
          </div>

          {results.length === 0 ? (
            <div className="mt-6 rounded-[20px] bg-neutral-50 py-20 text-center">
              <p className="text-neutral-500">No products match these filters.</p>
              <button type="button" className="mt-3 cursor-pointer font-semibold underline" onClick={() => setParams({})}>
                Clear filters
              </button>
            </div>
          ) : (
            <div className="mt-6">
              <ProductGrid products={visible} className="lg:grid-cols-3" />
            </div>
          )}

          {totalPages > 1 && (
            <div className="mt-10 flex flex-wrap justify-center gap-2">
              {pageNumbers.map((number) => (
                <button
                  key={number}
                  type="button"
                  onClick={() => changePage(number)}
                  className={`h-10 w-10 cursor-pointer rounded-lg text-sm ${number === page ? "bg-black text-white" : "bg-surface text-black"}`}
                >
                  {number}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </Container>
  );
};

export default Shop;
