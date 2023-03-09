import "../styles/globals.css";
import { Open_Sans } from "@next/font/google";
import { LocationWrapper } from "@/context/location";
import { CategoriesWrapper } from "@/context/categories";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const openSans = Open_Sans({ subsets: ["latin"] });

export default function App ({ Component, pageProps }) {
  return (
    <>
      <style jsx global>{`
        html {
          font-family: ${openSans.style.fontFamily};
        }
      `}</style>
      <LocationWrapper>
        <CategoriesWrapper>
          <Navbar />
          <Component {...pageProps} />
          <Footer />
        </CategoriesWrapper>
      </LocationWrapper>
    </>
  );
}
