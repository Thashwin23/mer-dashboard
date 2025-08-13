export default function SignupLayout({ children }) {
  return (
    <div className="grid grid-cols-12 min-h-screen">
      {/* Left Column - Common Image */}
      <div className="hidden lg:block col-span-4 bg-white">
        <img
          src="/assests/signup.png"
          alt="Signup Frame"
          className="h-[100vh] object-fill"
        />
      </div>

      {/* Right Column - Dynamic Page Content */}
      <div className="col-span-8 flex items-center justify-center  bg-[#F9F9F9] w-full">
        {children}
      </div>
    </div>
  );
}
