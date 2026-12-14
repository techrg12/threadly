import SectionHeading from "../../common/SectionHeading";
import Banner from "./Banner";
import brand from "../../assets/images/barnd.png";
import brand1 from "../../assets/images/barnd1.png";
import brand2 from "../../assets/images/barnd2.png";
import brand3 from "../../assets/images/barnd3.png";
import brand4 from "../../assets/images/barnd4.png";
import Container from "../../common/Container";
import StarRating from "../../common/StarRatings";
import category1 from "../../assets/images/category1.png"
import category2 from "../../assets/images/category2.png"
import category3 from "../../assets/images/category3.png"
import category4 from "../../assets/images/category4.png"
import ProductGrid from "../../common/ProductGrid";
import Loader from "../../common/Loader";
import { useProducts } from "../../hooks/useProducts";
import { sortProducts } from "../../utils/Catalog";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const { data, isLoading } = useProducts();
  const products = data ?? [];
  const newArrivals = sortProducts(products, "newest").slice(0, 4);
  const topSelling = sortProducts(products, "popular").slice(0, 4);

  const userComments = [
    {
      rating: 5,
      name: "Sarah M",
      comments: "I'm blown away by the quality and style of the clothes I received from Threadly. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations."
    },
    {
      rating: 5,
      name: "John D",
      comments: "Finding clothes that align with my personal style used to be a challenge until I discovered Threadly. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions."
    },
    {
      rating: 5,
      name: "Lila M",
      comments: "The quality of the fabric is excellent, and the fit is perfect. I love how comfortable and stylish the clothes are. Highly recommended!"
    },

  ]

  return (
    <>
      <div className="mainBanner">
        <Banner />
      </div>
      <Container className="flex flex-wrap items-center justify-center gap-8 py-12 opacity-40 md:justify-between">
        <div className="contents [&_img]:invert">
          <img src={brand} alt="Brand" className="h-5 w-auto md:h-7" />
          <img src={brand4} alt="Brand" className="h-5 w-auto md:h-7" />
          <img src={brand2} alt="Brand" className="h-5 w-auto md:h-7" />
          <img src={brand1} alt="Brand" className="h-5 w-auto md:h-7" />
          <img src={brand3} alt="Brand" className="h-5 w-auto md:h-7" />
        </div>
      </Container>

      <Container className="pb-16">
        <SectionHeading title="New arrivals" link="/newarrivals" />
        {isLoading ? <Loader /> : <ProductGrid products={newArrivals} />}
      </Container>

      <Container className="pb-16">
        <SectionHeading title="Top selling" link="/shop" />
        {isLoading ? <Loader /> : <ProductGrid products={topSelling} />}
      </Container>

      {/* BROWSE BY DRESS STYLE */}
      <div className="pt-18 pb-16 ">
        <Container>
          <div className="px-6 md:px-16 flex justify-center pt-[40px] md:pt-[80px] pb-[76px] flex-col bg-surface rounded-[40px]">
            <h2 className="stitch stitch-center text-2xl md:text-4xl font-extrabold text-black mb-[64px] text-center leading-[36px]">Browse by dress style</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              <div className="relative bg-no-repeat bg-cover min-h-[289px] w-full lg:col-span-1 cursor-pointer hover:scale-[1.02] transition-transform duration-300" style={{ backgroundImage: `url(${category1})` }} onClick={() => { navigate('/shop?style=Casual') }}>
                <span className="absolute top-[25px] left-[36px] text-[24px] md:text-[36px] font-bold text-black">Casual</span>
              </div>
              <div className="relative bg-no-repeat bg-cover min-h-[289px] w-full lg:col-span-2 cursor-pointer hover:scale-[1.02] transition-transform duration-300" style={{ backgroundImage: `url(${category3})` }} onClick={() => { navigate('/shop?style=Party') }}>
                <span className="absolute top-[25px] left-[36px] text-[24px] md:text-[36px] font-bold text-black">Partywear</span>
              </div>
              <div className="relative bg-no-repeat bg-cover min-h-[289px] w-full lg:col-span-2 cursor-pointer hover:scale-[1.02] transition-transform duration-300" style={{ backgroundImage: `url(${category2})` }} onClick={() => { navigate('/shop?style=Formal') }}>
                <span className="absolute top-[25px] left-[36px] text-[24px] md:text-[36px] font-bold text-black">Formal</span>
              </div>
              <div className="relative bg-no-repeat bg-cover min-h-[289px] w-full lg:col-span-1 cursor-pointer hover:scale-[1.02] transition-transform duration-300" style={{ backgroundImage: `url(${category4})` }} onClick={() => { navigate('/shop?style=Gym') }}>
                <span className="absolute top-[25px] left-[36px] text-[24px] md:text-[36px] font-bold text-black">Gym</span>
              </div>
            </div>
          </div>
        </Container>
      </div >

      {/* OUR HAPPY CUSTOMERS */}

      <div className="pb-[50px] md:py-[80px]">
        <Container>
          <h2 className="stitch text-2xl md:text-4xl font-extrabold text-black mb-[24px] md:mb-[64px] leading-[36px]">What customers say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {userComments.map((items, index) => {
              return (
                <div className="rounded-3xl bg-surface px-6 py-8" key={index}>
                  <StarRating rating={items.rating} maxstars={5} showRating={false} />
                  <h4 className="text-4 md:text-[20px] font-bold text-black mt-[15px] mb-3 ">{items.name}</h4>
                  <p className="text-[14px] md:text-4">{items.comments}</p>
                </div>
              )
            })}

          </div>
        </Container>
      </div>


    </>
  );
};

export default Home;
