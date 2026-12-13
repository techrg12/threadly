import mainbanner from "../../assets/images/mainbanner.svg";
import bannerModal from "../../assets/images/bannerModal.png";
import Container from "../../common/Container";
import CustomButton from "../../common/CustomButton";
import { useNavigate } from "react-router-dom";

const Banner = () => {
  const navigate = useNavigate();
  return (
    <div
      className="bg-[#F2F0F1] flex flex-col min-h-[663px] justify-start lg:justify-center bg-contain bg-right-bottom bg-no-repeat pt-[40px] lg:pt-0"
      style={{
        backgroundImage: `url(${mainbanner})`,
      }}
    >
      <Container>
        <div className="max-w-[596px]">
          <h1 className="text-[36px] leading-[34px] lg:leading-[64px]  lg:text-[64px] font-bold">
            FIND CLOTHES THAT MATCH <span className="text-accent">YOUR STYLE</span>
          </h1>
          <p className="text-[14px] leading-[20px] lg:leading-[22px] lg:text-[16px] mt-8">
            Browse through our diverse range of meticulously crafted garments,
            designed to bring out your individuality and cater to your sense of
            style.
          </p>
          <CustomButton
            className="mt-8 bg-black w-full lg:w-[210px] text-white px-13.5 rounded-[62px] py-4"
            title="Shop Now"
            type="button"
            onClick={() => { navigate("/shop"); }}
          />
          <div className="flex gap-[30px] justify-center lg:justify-start lg:gap-16 mt-12 lg:flex-nowrap flex-wrap">
            <div className="flex flex-col">
              <span className="text-[24px] lg:text-[40px] font-bold text-black">200+</span>
              <span className="mt-5 text-[12px] lg:text-[16px] whitespace-nowrap">
                International Brands
              </span>
            </div>
            {/* Vertical Divider 1 */}
            <div className="h-13 w-[1px] bg-black/10  self-center shrink-0"></div>
            <div className="flex flex-col">
              <span className="text-[24px] lg:text-[40px] font-bold text-black">2,000+</span>
              <span className="mt-5 text-[12px] lg:text-[16px] whitespace-nowrap">
                High-Quality Products
              </span>
            </div>
            {/* Vertical Divider 2 */}
            <div className="hidden lg:block h-13 w-[1px] bg-black/10  self-center shrink-0"></div>
            <div className="flex flex-col">
              <span className="text-[24px] lg:text-[40px] font-bold text-black">30,000+</span>
              <span className="mt-5 text-[12px] lg:text-[16px] whitespace-nowrap">
                Happy Customers
              </span>
            </div>
          </div>
        </div>

      </Container>
      <div className="block lg:hidden w-full h-full min-h-[448px] bg-center bg-cover bg-no-repeat"
        style={{
          backgroundImage: `url(${bannerModal})`,
        }}
      >
      </div>
    </div>
  );
};

export default Banner;
