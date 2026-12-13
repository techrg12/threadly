import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuthStore from "../../stores/AuthStore";
import SocialLogin from "./SocialLogin";
import AuthBanner from "./AuthBanner";

const Login = () => {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // demo login: the part before "@" is used as the name
    login({ name: email.split("@")[0], email });
    navigate("/account");
  };

  return (
    <div className="flex min-h-screen w-full bg-white font-sans">
      <div className="grid grid-cols-1 lg:grid-cols-12 w-full">
        {/* Left Column: Image Banner (Sticky, full viewport height on desktop) */}
        <AuthBanner usePage="login" />

        {/* Right Column: Form Container */}
        <div className="col-span-1 lg:col-span-7 flex flex-col justify-center items-center px-6 py-12 sm:px-12 md:px-20 lg:px-24 bg-white min-h-screen">
          <div className="w-full max-w-[440px]">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3.5xl sm:text-4xl font-extrabold text-black tracking-tight mb-2.5">
                Welcome Back
              </h1>
              <p className="text-neutral-500 text-sm sm:text-base leading-normal">
                Please enter your credentials to access your account.
              </p>
            </div>

            <SocialLogin />

            {/* Divider */}
            <div className="relative flex items-center justify-center my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-neutral-100"></div>
              </div>
              <span className="relative px-4 text-xs font-semibold uppercase tracking-wider text-neutral-400 bg-white">
                Or sign in with email
              </span>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="text-sm font-semibold text-neutral-800 mb-2 block px-1">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-5 py-3.5 bg-[#F0F0F0] border-0 rounded-full text-black placeholder-neutral-400 focus:outline-none focus:ring-1 focus:ring-black transition-all duration-200 text-sm"
                  required
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-neutral-800 mb-2 block px-1">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  className="w-full px-5 py-3.5 bg-[#F0F0F0] border-0 rounded-full text-black placeholder-neutral-400 focus:outline-none focus:ring-1 focus:ring-black transition-all duration-200 text-sm"
                  required
                />
              </div>

              <p className="px-1 text-xs text-neutral-500">Demo login: any email and password will work.</p>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-4 bg-black hover:bg-neutral-800 text-white font-bold rounded-full transition-all duration-200 active:scale-[0.98] shadow-md hover:shadow-lg mt-6 cursor-pointer text-sm"
              >
                Sign In
              </button>
            </form>

            {/* Footer text */}
            <p className="text-center text-sm text-neutral-600 mt-8">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-black font-extrabold hover:underline transition-all"
              >
                Sign Up for Free
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
