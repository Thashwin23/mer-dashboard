export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="bg-[#EAF4E7] w-screen h-screen flex justify-center items-center">
          {children}
        </div>
      </body>
    </html>
  );
}
