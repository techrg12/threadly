import { Link } from "react-router-dom";
import AuthBanner from "./AuthBanner";
import { useForm } from "react-hook-form";
import type { ForgotPasswordFormValues } from "../../types/Form";
import ControlledInput from "../../common/ControlledInput";
import CustomButton from "../../common/CustomButton";
import { forgotPasswordSchema } from "../../schemas/AuthSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import FadeIn from "../../common/FadeIn";
import PageTransition from "../../common/PageTransition";
import useToastStore from "../../stores/ToastStore";

const ForgotPassword = () => {
  const showToast = useToastStore((state) => state.show);
  const {
    handleSubmit,
    control,
    formState: { errors },
    reset
  } = useForm<ForgotPasswordFormValues>({
    mode: "onChange",
    defaultValues: {
      email: ""
    },
    resolver: zodResolver(forgotPasswordSchema)
  });

  const onFormSubmit = () => {
    showToast("Demo only: no reset email is sent");
    reset();
  };

  return (
    <PageTransition className="flex min-h-screen w-full bg-white font-sans">
      <div className="grid grid-cols-1 lg:grid-cols-12 w-full">
        {/* Left Column: Image Banner */}
        <FadeIn direction="left" delay={0.1} className="lg:col-span-5 hidden lg:block">
          <AuthBanner usePage="forgotPassword" />
        </FadeIn>

        {/* Right Column: Form Container */}
        <FadeIn direction="up" delay={0.2} className="col-span-1 lg:col-span-7 flex flex-col justify-center items-center px-6 py-12 sm:px-12 md:px-20 lg:px-24 bg-white min-h-screen">
          <div className="w-full max-w-[440px]">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3.5xl sm:text-4xl font-extrabold text-black tracking-tight mb-2.5">
                Forgot Password?
              </h1>
              <p className="text-neutral-500 text-sm sm:text-base leading-normal">
                Enter your email address and we'll send you a link to reset your password.
              </p>
            </div>

            {/* Form */}
            <form className="space-y-5" onSubmit={handleSubmit(onFormSubmit)}>
              <div>
                <ControlledInput
                  type="email"
                  name="email"
                  control={control}
                  label="Email Address"
                  placeholder="Enter your email address"
                  errors={errors}
                />
              </div>

              {/* Submit Button */}
              <CustomButton
                type="submit"
                title="Send Reset Link"
                className="w-full py-4 bg-black hover:bg-neutral-800 text-white font-bold rounded-full transition-all duration-200 active:scale-[0.98] shadow-md hover:shadow-lg mt-6 cursor-pointer text-sm"
              />
            </form>

            {/* Back to Login Link */}
            <div className="mt-8 text-center">
              <Link
                to="/login"
                className="inline-flex items-center gap-2 text-sm font-bold text-black hover:underline transition-all"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
                </svg>
                Back to Sign In
              </Link>
            </div>
          </div>
        </FadeIn>
      </div>
    </PageTransition>
  );
};

export default ForgotPassword;
