import { Outfit, Ovo } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  
  subsets: ["latin"],
  weight: ["400","500","600","700"],
});

const ovo = Ovo({
  subsets: ["latin"],
  weight: ["400"],
});



export const metadata = {
  title: "Portfolio - Hanaa HyderAli",
  description: "",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className="scroll-smooth bg-linear-to-r from-cyan-100 to-green-200 "
    >
      <body className={`${outfit.className} ${ovo.className} min-h-full antialiased leading-8 overflow-x-hidden flex flex-col`}>{children}</body>
    </html>
  );
}
