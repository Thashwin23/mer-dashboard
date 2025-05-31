import { Suspense } from "react";

export default function RootLayout({ children }) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <div className="bg-[#EAF4E7] w-screen h-screen flex justify-center items-center">
        {children}
      </div>
    </Suspense>
  );
}
