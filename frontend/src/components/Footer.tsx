import Container from "../common/Container";
import { Link } from "react-router-dom";
import Visa from "../assets/images/Visa.svg";
import Mastercard from "../assets/images/Mastercard.svg";
import Paypal from "../assets/images/Paypal.svg";
import Pay from "../assets/images/Pay.svg";
import gpay from "../assets/images/gpay.svg";
import CustomButton from "../common/CustomButton";
import { useState } from "react";
import useToastStore from "../stores/ToastStore";

const columns = [
  {
    title: "Company",
    links: [
      { to: "/about", label: "About" },
      { to: "/contact", label: "Contact Us" },
      { to: "/brands", label: "Brands" },
    ],
  },
  {
    title: "Help",
    links: [
      { to: "/delivery-details", label: "Delivery Details" },
      { to: "/terms", label: "Terms & Conditions" },
      { to: "/privacy", label: "Privacy Policy" },
    ],
  },
  {
    title: "My Account",
    links: [
      { to: "/account", label: "Account" },
      { to: "/orders", label: "Orders" },
      { to: "/cart", label: "Cart" },
    ],
  },
];

const Footer = () => {
  const [email, setEmail] = useState("");
  const showToast = useToastStore((state) => state.show);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault(); // stops the page from reloading
    showToast("Thanks for subscribing! (demo)");
    setEmail("");
  };

  return (
    <>
      {/* STAY UPTO DATE ABOUT OUR LATEST OFFERS */}
      <Container>
        <div className="bg-black flex flex-col md:flex-row gap-10 rounded-[20px] items-center justify-between px-[24px] py-[32px] md:px-[36px] md:py-[64px]">
          <h3 className="w-full max-w-[551px] text-white text-[30px] md:text-[40px] font-bold leading-[35px] md:leading-[45px]">
            STAY UPTO DATE ABOUT OUR LATEST OFFERS
          </h3>
          <form onSubmit={handleSubscribe} className="flex flex-col justify-center w-full md:gap-[14px] gap-[12px] md:items-end">
            <input
              type="email"
              required
              aria-label="Email address"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-white text-[14px] md:text-[16px] px-4 py-3 rounded-[62px] md:w-[349px] w-full"
            />
            <CustomButton
              type="submit"
              title="Subscribe to Newsletter"
              className="bg-white text-[14px] md:text-[16px] px-3 py-3 rounded-[62px] md:w-[349px] w-full"
            />
          </form>
        </div>
      </Container>
      <footer className="footer w-full mt-[50px] pb-[80px] bg-[#F0F0F0]">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 md:gap-[80px] gap-10 py-[50px]">
            <div className="w-full md:max-w-[248px]">
              <span className="font-bold text-black text-[28.85px] md:text-[33.45px]">
                Threadly
              </span>
              <p className="text-[14px] mt-[25px] mb-[35px]">
                We have clothes that suits your style and which you’re proud to
                wear. From women to men.
              </p>
              <div className=""></div>
            </div>
            {columns.map((column) => (
              <div key={column.title} className="flex flex-col">
                <span className="font-medium text-black mb-[26px]">{column.title}</span>
                <ul className="flex flex-col gap-[13px]">
                  {column.links.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to} className="hover:text-black">{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t w-full mb-[25px] border-black/10 w-full"></div>
          <div className="flex justify-between flex-col md:flex-row gap-5">
            <p>Threadly © 2000-2026, All Rights Reserved</p>
            <div className="flex gap-3 items-center">
              <div className="w-[46px] bg-white flex items-center justify-center h-[30.3px] rounded-[5.38]">
                <img src={Visa} alt="" />
              </div>
              <div className="w-[46px] bg-white flex items-center justify-center h-[30.3px] rounded-[5.38]">
                <img src={Mastercard} alt="" />
              </div>
              <div className="w-[46px] bg-white flex items-center justify-center h-[30.3px] rounded-[5.38]">
                <img src={Paypal} alt="" />
              </div>
              <div className="w-[46px] bg-white flex items-center justify-center h-[30.3px] rounded-[5.38]">
                <img src={Pay} alt="" />
              </div>
              <div className="w-[46px] bg-white flex items-center justify-center h-[30.3px] rounded-[5.38]">
                <img src={gpay} alt="" />
              </div>
            </div>
          </div>
        </Container>
      </footer>
    </>
  );
};

export default Footer;
