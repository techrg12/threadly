import { lazy } from "react";

export const Home = lazy(() => import("../pages/Home/Index"));
export const SingleProduct = lazy(() => import("../pages/Product/Index"));
export const Shop = lazy(() => import("../pages/Shop/Index"));
export const PageNotFound = lazy(() => import("../pages/NotFound/Index"));
export const Cart = lazy(() => import("../pages/Cart/Index"));
export const Checkout = lazy(() => import("../pages/Checkout/Index"));
export const Login = lazy(() => import("../pages/Auth/Login"));
export const CreateAccount = lazy(() => import("../pages/Auth/CreateAccount"));
export const ForgotPassword = lazy(() => import("../pages/Auth/ForgotPassword"));
export const NewArrivals = lazy(() => import("../pages/NewArrivals/Index"));
export const Brands = lazy(() => import("../pages/Brands/Index"));
export const ContactUs = lazy(() => import("../pages/ContactUs/Index"));
export const Account = lazy(() => import("../pages/Account/Index"));
export const Orders = lazy(() => import("../pages/Orders/Index"));
export const Info = lazy(() => import("../pages/Info/Index"));
