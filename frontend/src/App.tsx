import { Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Loader from "./common/Loader";
import {
  Home, SingleProduct, Shop, PageNotFound, Cart, Checkout, Login, CreateAccount, ForgotPassword,
  NewArrivals, Brands, ContactUs, Account, Orders, Info,
} from "./routes/LazyRoutes";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Suspense fallback={<Loader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<SingleProduct />} />
            <Route path="/newarrivals" element={<NewArrivals />} />
            <Route path="/brands" element={<Brands />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<CreateAccount />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/account" element={<Account />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/about" element={<Info />} />
            <Route path="/delivery-details" element={<Info />} />
            <Route path="/terms" element={<Info />} />
            <Route path="/privacy" element={<Info />} />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </Suspense>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
