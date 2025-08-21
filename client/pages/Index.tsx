import { useState } from "react";
import { EyeOff } from "lucide-react";

export default function Index() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-white flex flex-col sm:items-center sm:justify-center sm:bg-gray-50">
      <div className="w-full max-w-sm mx-auto bg-white sm:shadow-xl sm:rounded-2xl overflow-hidden">
        {/* Mobile Status Bar - only visible on mobile */}
        <div className="flex justify-between items-center px-5 py-3.5 h-11 backdrop-blur-lg sm:hidden">
          <div className="text-[15px] font-semibold text-neutral-dark-darkest tracking-[-0.165px] font-['SF_Pro_Text']">
            9:41
          </div>
          <div className="flex items-center gap-1.5">
            {/* Signal bars */}
            <div className="flex items-end gap-[1px] h-3">
              <div className="w-0.5 h-1 bg-black rounded-[1.2px]"></div>
              <div className="w-0.5 h-1.5 bg-black rounded-[1.2px]"></div>
              <div className="w-0.5 h-2 bg-black rounded-[1.2px]"></div>
              <div className="w-0.5 h-3 bg-black rounded-[1.2px]"></div>
            </div>
            {/* WiFi icon */}
            <div className="text-neutral-dark-darkest text-sm">􀙇</div>
            {/* Battery icon */}
            <div className="text-neutral-dark-darkest text-[17px]">􀛨</div>
          </div>
        </div>

        {/* Header Image Area */}
        <div className="h-[312px] sm:h-48 bg-highlight-lightest flex items-center justify-center px-10">
          <div className="w-8 h-8 bg-highlight-light rounded"></div>
        </div>

        {/* Login Content */}
        <div className="flex-1 px-6 py-10 flex flex-col w-full">
          {/* Welcome Title */}
          <h1 className="text-2xl font-extrabold text-black mb-6 tracking-[0.24px] font-['Inter']">
            Welcome!
          </h1>

          {/* Form */}
          <div className="space-y-4 mb-6">
            {/* Name Input */}
            <div className="relative">
              <input
                type="text"
                placeholder="Name"
                className="w-full h-12 px-4 border border-neutral-darkest rounded-xl text-sm placeholder:text-neutral-dark-lightest font-['Inter'] focus:outline-none focus:ring-2 focus:ring-highlight-darkest focus:border-transparent"
              />
            </div>

            {/* Password Input */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="w-full h-12 px-4 pr-12 border border-neutral-darkest rounded-xl text-sm placeholder:text-neutral-dark-lightest font-['Inter'] focus:outline-none focus:ring-2 focus:ring-highlight-darkest focus:border-transparent"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-dark-lightest hover:text-neutral-dark-light transition-colors"
              >
                <EyeOff className="w-4 h-4" />
              </button>
            </div>

            {/* Forgot Password Link */}
            <div className="text-right">
              <a
                href="#"
                className="text-xs font-semibold text-highlight-darkest font-['Inter'] hover:underline"
              >
                Forgot password?
              </a>
            </div>
          </div>

          {/* Login Button */}
          <button className="w-full h-12 bg-highlight-darkest text-white text-xs font-semibold rounded-xl font-['Inter'] hover:bg-blue-700 transition-colors mb-4">
            Login
          </button>

          {/* Register Link */}
          <div className="text-center text-xs font-['Inter'] tracking-[0.12px] mb-6">
            <span className="text-neutral-dark-light">Not a member? </span>
            <a href="#" className="text-highlight-darkest font-semibold hover:underline">
              Register now
            </a>
          </div>

          {/* Divider */}
          <div className="flex items-center my-6">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-neutral-darkest to-transparent"></div>
          </div>

          {/* Social Login */}
          <div className="flex flex-col items-center gap-4">
            <div className="text-xs text-neutral-dark-light font-['Inter'] tracking-[0.12px]">
              Or continue with
            </div>
            
            <div className="flex items-center gap-3">
              {/* Google Button */}
              <button className="w-10 h-10 bg-support-error-dark rounded-full flex items-center justify-center hover:opacity-90 transition-opacity">
                <svg className="w-3 h-3" viewBox="0 0 24 24" fill="white">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
              </button>

              {/* Apple Button */}
              <button className="w-10 h-10 bg-neutral-dark-darkest rounded-full flex items-center justify-center hover:opacity-90 transition-opacity">
                <svg className="w-3 h-3" viewBox="0 0 24 24" fill="white">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
              </button>

              {/* Facebook Button */}
              <button className="w-10 h-10 bg-highlight-darkest rounded-full flex items-center justify-center hover:opacity-90 transition-opacity">
                <svg className="w-3 h-3" viewBox="0 0 24 24" fill="white">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
