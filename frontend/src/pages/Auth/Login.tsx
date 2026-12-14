import { Link, useNavigate } from "react-router-dom";
import useAuthStore from "../../stores/AuthStore";
import AuthBanner from "./AuthBanner";
import SocialLogin from "./SocialLogin";
import ControlledInput from "../../common/ControlledInput";
import { useForm } from "react-hook-form";
import type { LoginFormValues } from "../../types/Form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginAccountSchema } from "../../schemas/AuthSchema";
import ControlledCheckbox from "../../common/ControlledCheckbox";
import CustomButton from "../../common/CustomButton";

const Login = () => {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  const {
    handleSubmit,
    control,
    formState: { errors }
  } = useForm({
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
      remember_me: false
    },
    resolver: zodResolver(loginAccountSchema)
  })

  const onSubmit = (data: LoginFormValues) => {
    // demo login: the part before "@" is used as the name
    login({ name: data.email.split("@")[0], email: data.email });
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

            {/* Social Logins (Rounded style matching Threadly logo search style) */}
            <SocialLogin usePage="login" />

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <ControlledInput
                type="text"
                name="email"
                control={control}
                label="Enter your email"
                placeholder="email address"
                errors={errors}
              />
              <ControlledInput
                type="password"
                name="password"
                control={control}
                label="Enter your password"
                placeholder="password"
                errors={errors}
              />

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between pt-1 px-1">
                <ControlledCheckbox
                  name="remember_me"
                  control={control}
                  label="Remember me"
                  errors={errors}
                />
                <Link
                  to="/forgot-password"
                  className="text-sm font-semibold text-neutral-600 hover:text-black hover:underline transition-colors"
                >
                  Forgot Password?
                </Link>
              </div>

              <p className="px-1 text-xs text-neutral-500">Demo login: any email and password will work.</p>

              {/* Submit Button */}
              <CustomButton
                type="submit"
                title="Sign In"
                className="w-full py-4 bg-black hover:bg-neutral-800 text-white font-bold rounded-full transition-all duration-200 active:scale-[0.98] shadow-md hover:shadow-lg mt-6 cursor-pointer text-sm"
              />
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
