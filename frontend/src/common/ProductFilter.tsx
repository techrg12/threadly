import { useSearchParams } from "react-router-dom";
import Slider from "rc-slider";
import "rc-slider/assets/index.css";
import type { Product } from "../types/Products";
import { MAX_PRICE } from "../utils/Catalog";
import ColorList from "./ColorList";
import FilterList from "./FilterList";
import SizeList from "./SizeList";

const ProductFilter = ({ products }: { products: Product[] }) => {
  const [params, setParams] = useSearchParams();
  const maxPrice = Number(params.get("max") || MAX_PRICE);

  // Set() removes duplicate values
  const categories = [...new Set(products.map((p) => p.category))];
  const styles = [...new Set(products.map((p) => p.dressStyle))];
  const brands = [...new Set(products.map((p) => p.brand))];
  const colors = [...new Set(products.flatMap((p) => p.colors))];
  const sizes = [...new Set(products.flatMap((p) => p.sizes))];

  // Clicking a selected filter again removes it
  const toggleFilter = (name: string, value: string) => {
    if (params.get(name) === value) {
      params.delete(name);
    } else {
      params.set(name, value);
    }
    params.delete("page");
    setParams(params);
  };

  const changePrice = (value: number | number[]) => {
    params.set("max", String(value));
    params.delete("page");
    setParams(params, { replace: true });
  };

  return (
    <div className="flex h-fit flex-col gap-6 rounded-[20px] border border-black/10 px-5 py-6">
      <div className="flex items-center justify-between">
        <h3 className="text-[20px] font-bold text-black">Filters</h3>
        <button type="button" className="cursor-pointer text-sm underline" onClick={() => setParams({})}>
          Clear all
        </button>
      </div>

      <FilterList options={categories} selected={params.get("category")} onSelect={(v) => toggleFilter("category", v)} />

      <div>
        <h3 className="mb-4 font-bold text-black">Max Price: ${maxPrice}</h3>
        <Slider
          min={0}
          max={MAX_PRICE}
          step={5}
          value={maxPrice}
          onChange={changePrice}
          styles={{ track: { background: "var(--color-black)" }, handle: { background: "var(--color-black)", borderColor: "var(--color-black)" } }}
        />
      </div>

      <div>
        <h3 className="mb-4 font-bold text-black">Colors</h3>
        <div className="flex flex-wrap gap-3">
          {colors.map((color) => (
            <ColorList key={color} color={color} selected={params.get("color") === color} onClick={() => toggleFilter("color", color)} />
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-4 font-bold text-black">Sizes</h3>
        <div className="grid grid-cols-2 gap-3">
          {sizes.map((size) => (
            <SizeList key={size} size={size} selected={params.get("size") === size} onClick={() => toggleFilter("size", size)} />
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-4 font-bold text-black">Dress Style</h3>
        <FilterList options={styles} selected={params.get("style")} onSelect={(v) => toggleFilter("style", v)} />
      </div>

      <div>
        <h3 className="mb-4 font-bold text-black">Brand</h3>
        <FilterList options={brands} selected={params.get("brand")} onSelect={(v) => toggleFilter("brand", v)} />
      </div>
    </div>
  );
};

export default ProductFilter;
