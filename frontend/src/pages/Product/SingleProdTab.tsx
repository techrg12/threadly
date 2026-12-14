import { useState } from "react";
import StarRating from "../../common/StarRatings";
import type { Product } from "../../types/Products";

const TABS = [
  { id: "details", label: "Product Details" },
  { id: "reviews", label: "Rating & Reviews" },
  { id: "faqs", label: "FAQs" },
];

const REVIEWS = [
  { name: "Sample reviewer A", rating: 5, text: "Fits well and the fabric feels great." },
  { name: "Sample reviewer B", rating: 4, text: "Good quality. I would order one size up for a relaxed fit." },
];

const FAQS = [
  { q: "How do I pick a size?", a: "Choose your usual size. Go one size up if you prefer a loose fit." },
  { q: "Is this a real store?", a: "No. This is a portfolio demo, so nothing is shipped or charged." },
];

const SingleProdTab = ({ product }: { product: Product }) => {
  const [activeTab, setActiveTab] = useState("details");

  return (
    <div className="mb-16 w-full">
      <div className="mb-8 grid grid-cols-3 border-b border-black/10 text-center">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`cursor-pointer pb-4 text-sm md:text-[20px] ${activeTab === tab.id ? "border-b-[3px] border-accent text-black" : "text-black/60"}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "details" && (
        <div className="text-black/60">
          <p>{product.description}</p>
          <p className="mt-4">Brand: {product.brand} · Category: {product.category} · Style: {product.dressStyle}</p>
        </div>
      )}
      {activeTab === "reviews" && (
        <div className="grid gap-4 md:grid-cols-2">
          {REVIEWS.map((review) => (
            <div key={review.name} className="rounded-[20px] border border-black/10 p-5">
              <StarRating rating={review.rating} />
              <p className="mt-3 font-bold text-black">{review.name}</p>
              <p className="mt-1 text-black/60">{review.text}</p>
            </div>
          ))}
        </div>
      )}
      {activeTab === "faqs" && (
        <div className="flex flex-col gap-3">
          {FAQS.map((faq) => (
            <details key={faq.q} className="rounded-[14px] border border-black/10 p-4">
              <summary className="cursor-pointer font-semibold text-black">{faq.q}</summary>
              <p className="mt-2 text-black/60">{faq.a}</p>
            </details>
          ))}
        </div>
      )}
    </div>
  );
};

export default SingleProdTab;
