import { Link } from "react-router-dom";
import Logo from "../../common/Logo";
import authBanner from "../../assets/images/auth_banner.png";
import type { AuthBannerProps } from "../../types/Common";

const AuthBanner = ({ usePage }: AuthBannerProps) => {
    return (
        <div className="hidden lg:flex lg:col-span-5 relative overflow-hidden bg-neutral-900 flex-col justify-between p-12 text-white h-screen sticky top-0">
            <img
                src={authBanner}
                alt="Auth Banner"
                className="absolute inset-0 w-full h-full object-cover object-center opacity-85 transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20" />

            {/* Logo Overlay */}
            <Link to="/" className="z-10 hover:opacity-90 transition-opacity">
                <span className="text-white"><Logo /></span>
            </Link>

            {/* Content Overlay */}
            <div className="z-10 mt-auto">
                <h2 className="text-3xl font-bold leading-tight mb-4">
                    {usePage === "login"
                        ? "Elevate Your Everyday Style"
                        : usePage === "forgotPassword"
                        ? "Secure Your Account"
                        : "Join the Threadly Community"}
                </h2>
                <p className="text-neutral-300 text-sm max-w-md leading-relaxed">
                    {usePage === "login"
                        ? "Explore our curated collections of streetwear, casual clothing, and accessories designed to express your unique personality."
                        : usePage === "forgotPassword"
                        ? "Don't worry, it happens! Reset your password quickly and get back to enjoying your favorite styles."
                        : "Sign up today to receive early access to new arrivals, member-only discounts, and a personalized shopping experience tailored to your style."}
                </p>
            </div>
        </div>
    )
}

export default AuthBanner
