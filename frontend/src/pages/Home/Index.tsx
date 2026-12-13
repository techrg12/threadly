import CustomButton from "../../common/CustomButton";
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
      <div className="bg-black">
        <Container className="h-[146px] md:h-[122px] flex items-center flex-wrap gap-3 justify-evenly md:justify-between ">
          <img src={brand} alt="Brand" className="h-[23.25px] w-[116.44px] md:h-[33.16px] md:w-[166.48px]" />
          <img src={brand4} alt="Brand" className="h-[26.63px] w-[63.81px] md:h-[38px] md:w-[91px]" />
          <img src={brand2} alt="Brand" className="h-[25.24px] w-[109.39px] md:h-[36px] md:w-[156px]" />
          <img src={brand1} alt="Brand" className="w-[134px] h-[21.75px] md:h-[33.35px] md:w-[206px]" />
          <img src={brand3} alt="Brand" className="h-[20.47px] w-[127px] md:h-[33.16px] md:w-[166.48px]" />
        </Container>
      </div>

      {/* New Arrival section */}
      <div className="pt-18 pb-16 border-b-[1px] border-[#E5E4E7] ">
        <Container className="flex justify-center  items-center flex-col" >
          <h2 className="text-[32px] md:text-[48px] font-bold text-black mb-[55px]">NEW ARRIVALS</h2>
          {isLoading ? <Loader /> : <ProductGrid products={newArrivals} />}
          <CustomButton
            className="px-[54px] py-[16px] w-[218px] mt-9  border-[1px] border-black rounded-[62px]"
            title="View All"
            type="button"
            onClick={() => { navigate("/shop"); }}
          />
        </Container>
      </div >

      {/* Top Selling section */}
      <div className="pt-18 pb-16 border-b-[1px] border-[#E5E4E7] ">
        <Container className="flex justify-center  items-center flex-col" >
          <h2 className="text-[32px] md:text-[48px] font-bold text-black mb-[55px]">TOP SELLING</h2>
          {isLoading ? <Loader /> : <ProductGrid products={topSelling} />}
          <CustomButton
            className="px-[54px] py-[16px] w-[218px] mt-9  border-[1px] border-black rounded-[62px]"
            title="View All"
            type="button"
            onClick={() => { navigate("/shop"); }}
          />
        </Container>
      </div >

      {/* BROWSE BY DRESS STYLE */}
      <div className="pt-18 pb-16 ">
        <Container>
          <div className="px-6 md:px-16 flex justify-center pt-[40px] md:pt-[80px] pb-[76px] flex-col bg-[#F0F0F0] rounded-[40px]">
            <h2 className="text-[32px] md:text-[48px] font-bold text-black mb-[64px] text-center leading-[36px]">BROWSE BY DRESS STYLE</h2>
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
          <h2 className="text-[32px] md:text-[48px] font-bold text-black mb-[24px] md:mb-[64px] leading-[36px]">OUR HAPPY CUSTOMERS</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {userComments.map((items, index) => {
              return (
                <div className="border border-black/10 px-5 py-8 rounded-[20px]" key={index}>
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
