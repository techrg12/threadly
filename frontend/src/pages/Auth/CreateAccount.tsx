import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import type { CreateAccountFormValues } from "../../types/Form";
import CustomButton from "../../common/CustomButton";
import AuthBanner from "./AuthBanner";
import SocialLogin from "./SocialLogin";
import useAuthStore from "../../stores/AuthStore";
import ControlledInput from "../../common/ControlledInput";
import { createAccountSchema } from "../../schemas/AuthSchema";
import { zodResolver } from "@hookform/resolvers/zod";

const CreateAccount = () => {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
  } = useForm<CreateAccountFormValues>({
    mode: "onChange",
    shouldFocusError: true,
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      password: "",
      confirm_password: "",
      accept_terms: false
    },
    resolver: zodResolver(createAccountSchema),
  })
  const onSubmit = (data: CreateAccountFormValues) => {
    login({ name: `${data.first_name} ${data.last_name}`, email: data.email });
    navigate("/account");
  };

  return (
    <div className="flex min-h-screen w-full bg-white font-sans">
      <div className="grid grid-cols-1 lg:grid-cols-12 w-full">
        {/* Left Column: Image Banner (Sticky, full viewport height on desktop) */}
        <AuthBanner usePage="createAccount" />

        {/* Right Column: Form Container */}
        <div className="col-span-1 lg:col-span-7 flex flex-col justify-center items-center px-6 py-12 sm:px-12 md:px-20 lg:px-24 bg-white min-h-screen">
          <div className="w-full max-w-[440px]">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3.5xl sm:text-4xl font-extrabold text-black tracking-tight mb-2.5">
                Create an Account
              </h1>
              <p className="text-neutral-500 text-sm sm:text-base leading-normal">
                Join us and start shopping for the latest trends.
              </p>
            </div>

            {/* Social Logins */}
            <SocialLogin />

            {/* Divider */}
            <div className="relative flex items-center justify-center my-5">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-neutral-100"></div>
              </div>
              <span className="relative px-4 text-xs font-semibold uppercase tracking-wider text-neutral-400 bg-white">
                Or sign up with email
              </span>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <ControlledInput
                  name="first_name"
                  control={control}
                  type="text"
                  placeholder="Enter your first name"
                  label="First Name"
                  errors={errors}
                />
              </div>

              <div>
                <ControlledInput
                  name="last_name"
                  control={control}
                  type="text"
                  placeholder="Enter your last name"
                  label="Last Name"
                  errors={errors}
                />
              </div>

              <div>
                <ControlledInput
                  name="email"
                  control={control}
                  type="text"
                  placeholder="Enter your email"
                  label="Email Address"
                  errors={errors}
                />
              </div>

              <div>
                <ControlledInput
                  name="password"
                  control={control}
                  type="password"
                  placeholder="Enter your password"
                  label="Password"
                  errors={errors}
                />
              </div>

              <div>
                <ControlledInput
                  name="confirm_password"
                  control={control}
                  type="password"
                  placeholder="Enter your confirm password"
                  label="Confirm Password"
                  errors={errors}
                />
              </div>

              {/* Terms Checkbox */}
              <div className="pt-1 px-1">
                <label className="flex items-start gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    {...register("accept_terms")}
                    className="w-4 h-4 mt-0.5 rounded border-neutral-300 text-black focus:ring-black accent-black cursor-pointer"
                  />
                  <span className="text-sm font-medium text-neutral-600 group-hover:text-black transition-colors select-none leading-tight">
                    I agree to the{" "}
                    <Link target="_blank" to="/terms" className="text-black font-semibold hover:underline">
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link target="_blank" to="/privacy" className="text-black font-semibold hover:underline">
                      Privacy Policy
                    </Link>
                  </span>
                </label>
                {errors.accept_terms && <p className="mt-1 text-sm text-red-500">{errors.accept_terms.message}</p>}
              </div>

              {/* Submit Button */}
              <CustomButton
                title="Create Account"
                type="submit"
                className="w-full py-4 bg-black hover:bg-neutral-800 text-white font-bold rounded-full transition-all duration-200 active:scale-[0.98] shadow-md hover:shadow-lg mt-6 cursor-pointer text-sm"
              />

            </form>

            {/* Footer text */}
            <p className="text-center text-sm text-neutral-600 mt-6">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-black font-extrabold hover:underline transition-all"
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateAccount;
