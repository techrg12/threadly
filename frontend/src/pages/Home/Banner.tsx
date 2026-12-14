import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import modelImage from "../../assets/images/auth_banner.png";
import Container from "../../common/Container";

const photo = (id: string) => `https://images.unsplash.com/photo-${id}?w=1200&auto=format&fit=crop&q=80`;

const slides = [
  { tag: "New season, 2026", title: "Everyday clothes, made to be worn.", text: "Easy layers, good denim and soft basics.", button: "Shop now", to: "/shop", image: modelImage, color: "bg-[#efeeec]" },
  { tag: "Season sale", title: "Good pieces, friendlier prices.", text: "Selected styles are on sale right now.", button: "Shop sale", to: "/shop?onsale=true", image: photo("1483985988355-763728e1935b"), color: "bg-[#ece7e2]" },
  { tag: "Just landed", title: "Comfort that keeps its shape.", text: "Fresh hoodies and joggers for slow days.", button: "See new arrivals", to: "/newarrivals", image: photo("1515886657613-9f3515b0c78f"), color: "bg-[#e6eef0]" },
];

const categories = [
  { name: "T-Shirts", image: photo("1583743814966-8936f5b7be1a") },
  { name: "Hoodies", image: photo("1556821840-3a63f95609a7") },
  { name: "Jeans", image: photo("1542272604-787c3835535d") },
];

const SLIDE_TIME = 5000;

const Banner = () => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const showSlide = (index: number) => setCurrent((index + slides.length) % slides.length);

  // move to the next slide after a few seconds, unless the mouse is on the slider
  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(() => setCurrent((current + 1) % slides.length), SLIDE_TIME);
    return () => clearTimeout(timer);
  }, [current, paused]);

  return (
    <>
      <section className="group relative overflow-hidden" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        {/* all slides sit side by side; we slide the row left */}
        <div className="flex transition-transform duration-700 ease-out" style={{ transform: `translateX(-${current * 100}%)` }}>
          {slides.map((slide, index) => (
            <div key={slide.title} inert={index !== current} className={`grid w-full shrink-0 md:grid-cols-2 ${slide.color}`}>
              <div className="order-2 flex flex-col justify-center px-6 pb-20 pt-8 md:order-1 md:px-25 md:py-16">
                <p className="text-sm font-semibold text-accent">{slide.tag}</p>
                <h1 className="mt-3 text-4xl font-extrabold leading-[1.05] md:text-6xl">{slide.title}</h1>
                <p className="mt-5 max-w-md text-black/60">{slide.text}</p>
                <Link to={slide.to} className="mt-8 w-fit rounded-full bg-black px-8 py-3.5 font-semibold text-white hover:opacity-85">
                  {slide.button}
                </Link>
              </div>
              <img src={slide.image} alt="" className="order-1 h-[360px] w-full object-cover object-center md:order-2 md:h-[620px]" />
            </div>
          ))}
        </div>

        {/* dots and arrows */}
        <div className="absolute bottom-6 left-6 flex items-center gap-2 md:left-25">
          {slides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              aria-label={`Show slide ${index + 1}`}
              onClick={() => showSlide(index)}
              className={`h-1.5 cursor-pointer rounded-full transition-all ${index === current ? "w-10 bg-accent" : "w-4 bg-black/20"}`}
            />
          ))}
        </div>
        <div className="absolute bottom-4 right-4 flex gap-2">
          <button type="button" aria-label="Previous slide" onClick={() => showSlide(current - 1)} className="h-10 w-10 cursor-pointer rounded-full bg-white shadow hover:bg-black hover:text-white">←</button>
          <button type="button" aria-label="Next slide" onClick={() => showSlide(current + 1)} className="h-10 w-10 cursor-pointer rounded-full bg-white shadow hover:bg-black hover:text-white">→</button>
        </div>
      </section>

      <Container className="pt-4">
        <div className="grid gap-4 sm:grid-cols-3">
          {categories.map((category) => (
            <Link key={category.name} to={`/shop?category=${category.name}`} className="group relative h-64 overflow-hidden rounded-3xl bg-surface">
              <img src={category.image} alt={category.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <span className="absolute bottom-4 left-4 rounded-full bg-white px-5 py-2 text-sm font-bold">{category.name} →</span>
            </Link>
          ))}
        </div>
      </Container>
    </>
  );
};

export default Banner;
