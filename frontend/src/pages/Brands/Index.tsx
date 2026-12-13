import { Link } from "react-router-dom";
import Breadcrumbs from "../../common/Breadcrumbs";
import Container from "../../common/Container";
import type { BrandInfo } from "../../types/Products";

const BRANDS_DATA: BrandInfo[] = [
  {
    name: "Versace",
    tagline: "Bold patterns and luxury aesthetics.",
    image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=600&auto=format&fit=crop&q=80",
    description: "Discover Italian luxury fashion, featuring iconic baroque patterns, bold statement apparel, and high-fashion streetwear."
  },
  {
    name: "Zara",
    tagline: "Modern urban styles and daily essentials.",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&auto=format&fit=crop&q=80",
    description: "Explore fast-fashion and contemporary streetwear designed to keep you updated with the latest high-street trends."
  },
  {
    name: "Gucci",
    tagline: "Classic patterns and luxury fashion.",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&auto=format&fit=crop&q=80",
    description: "A symbol of classic craftsmanship and eccentric luxury. Featuring premium leather accessories, statement coats, and knitwear."
  },
  {
    name: "Prada",
    tagline: "Minimalist designs and sophisticated cuts.",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&auto=format&fit=crop&q=80",
    description: "Sophisticated minimalism meets urban utility. Discover clean jackets, modern nylon bags, and premium tailoring."
  },
  {
    name: "Calvin Klein",
    tagline: "Premium casual denim and underwear.",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600&auto=format&fit=crop&q=80",
    description: "Timeless simplicity and casual confidence. Featuring premium denim jeans, cotton basics, and modern styling."
  }
];

const Brands = () => {
  return (
    <Container className="py-10">
      <Breadcrumbs current="Brands" />

      {/* Brand List View (Presentational) */}
      <div>
        <div className="border-b border-neutral-100 pb-6 mb-8">
          <h1 className="text-4xl font-extrabold text-black tracking-tight uppercase">
            Featured Brands
          </h1>
          <p className="text-neutral-500 text-sm sm:text-base mt-1.5 max-w-xl">
            Explore custom-curated collections from global fashion houses and high-street labels.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BRANDS_DATA.map((brand) => (
            <div
              key={brand.name}
              className="group bg-white border border-neutral-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="h-64 relative overflow-hidden bg-neutral-900">
                <img
                  src={brand.image}
                  alt={brand.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="text-xs font-bold uppercase tracking-widest text-neutral-300">
                    Brand
                  </span>
                  <h3 className="text-3xl font-extrabold tracking-tight mt-1">{brand.name}</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-neutral-800 font-semibold text-sm mb-2">{brand.tagline}</p>
                <p className="text-neutral-500 text-xs leading-relaxed line-clamp-2">{brand.description}</p>
                <Link to={`/shop?brand=${encodeURIComponent(brand.name)}`} className="mt-4 flex items-center gap-1.5 text-xs font-bold text-black uppercase hover:underline">
                  Shop Collection
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
};

export default Brands;
