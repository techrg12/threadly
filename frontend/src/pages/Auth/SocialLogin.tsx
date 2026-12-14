import useToastStore from "../../stores/ToastStore"
import type { AuthBannerProps } from "../../types/Common"


const SocialLogin = ({ usePage }: AuthBannerProps) => {
    const showToast = useToastStore((state) => state.show)
    const notAvailable = () => showToast("Social login is not available in this demo")

    return (
        <>
            <div className="grid grid-cols-2 gap-4 mb-6">
                <button
                    type="button"
                    onClick={notAvailable}
                    className="flex items-center justify-center gap-2.5 px-4 py-3.5 border border-neutral-200 rounded-full hover:bg-neutral-50 active:scale-[0.98] transition-all cursor-pointer font-medium text-sm text-neutral-800"
                >
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path
                            fill="#EA4335"
                            d="M12.24 10.285V14.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.859-3.578-7.859-8s3.529-8 7.859-8c2.46 0 4.105 1.025 5.047 1.926l3.227-3.107C18.422 2.064 15.652 1 12.24 1c-6.076 0-11 4.924-11 11s4.924 11 11 11c6.34 0 10.557-4.46 10.557-10.74 0-.72-.08-1.272-.176-1.785H12.24z"
                        />
                    </svg>
                    Google
                </button>
                <button
                    type="button"
                    onClick={notAvailable}
                    className="flex items-center justify-center gap-2.5 px-4 py-3.5 border border-neutral-200 rounded-full hover:bg-neutral-50 active:scale-[0.98] transition-all cursor-pointer font-medium text-sm text-neutral-800"
                >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-.96.04-2.13.64-2.82 1.45-.6.7-1.13 1.84-.99 2.94.12.02.24.03.36.03.9 0 2.02-.55 2.46-1.36z" />
                    </svg>
                    Apple
                </button>
            </div>
            {/* Divider */}
            <div className="relative flex items-center justify-center my-6">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-neutral-100"></div>
                </div>
                <span className="relative px-4 text-xs font-semibold uppercase tracking-wider text-neutral-400 bg-white">
                    {usePage === "login" ? "Or sign in with email" : "Or sign up with email"}
                </span>
            </div>
        </>
    )
}

export default SocialLogin
