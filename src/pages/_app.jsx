import "../styles/globals.css";

import Head from "next/head";
import { Open_Sans } from "@next/font/google";
import { LoadScript } from "@react-google-maps/api";
import { LocationWrapper } from "@/context/location";
import { CategoriesWrapper } from "@/context/categories";
import { UserDataWrapper } from "@/context/userData";
import { UserProvider } from "@auth0/nextjs-auth0/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DownloadApp from "@/components/DownloadApp";
import { GOOGLE_API_KEY } from "../../config";

const openSans = Open_Sans({
  subsets: ["latin"]
});

const libraries = ["places"];

export default function App ({ Component, pageProps }) {
  return (
    <>
      <Head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1 maximum-scale=1"
        />
      </Head>
      <style jsx global>{`
        html {
          font-family: ${openSans.style.fontFamily};
        }
      `}</style>
      <UserProvider>
        <UserDataWrapper>
          <LocationWrapper>
            <LoadScript googleMapsApiKey={GOOGLE_API_KEY} libraries={libraries}>
              <CategoriesWrapper>
                <Navbar />
                <Component {...pageProps} />
                <Footer />
                <DownloadApp />
              </CategoriesWrapper>
            </LoadScript>
          </LocationWrapper>
        </UserDataWrapper>
      </UserProvider>
    </>
  );
}
