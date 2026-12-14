import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import useToastStore from "../stores/ToastStore";
import type { LayoutProps } from "../types/Common";
import Footer from "./Footer";
import Header from "./Header";

const Layout = ({ children }: LayoutProps) => {
  const { pathname } = useLocation();
  const toast = useToastStore((state) => state.message);
  const isAuthPage = ["/login", "/register", "/forgot-password"].includes(pathname);

  // start every new page from the top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="w-full min-h-screen flex flex-col">
      {!isAuthPage && <Header />}
      <main className="flex-1 flex flex-col">{children}</main>
      {!isAuthPage && <Footer />}
      {toast && (
        <div role="status" className="fixed bottom-5 left-1/2 z-200 -translate-x-1/2 rounded-full bg-black px-6 py-3 text-sm text-white shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
};

export default Layout;
