import { Roboto_Slab, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navigation/Navbar";
import Footer from "@/components/Navigation/footer";

const robotoSlab = Roboto_Slab({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-robotoslab",
});

const inter = Inter({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

export const metadata = {
  title: "CareerHub",
  description: "Discover and Hire Top Talent Effortlessly",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scribe-recorder-ready="true">
      <body
        className={`${inter.className}  ${robotoSlab.className} antialiased min-h-screen flex flex-col`}>
        <Navbar />
        <main className="flex-grow">
        {children}
        <Footer />
        </main>
      </body>
    </html>
  );
}
