import "../styles/globals.css";
import { Open_Sans } from "@next/font/google";
import { LocationWrapper } from "@/context/location";
import Head from "next/head";
import { LoadScript } from "@react-google-maps/api";

const openSans = Open_Sans({ subsets: ["latin"] });

const lib = ["places"];

export default function App ({ Component, pageProps }) {
  return (
    <>
      <Head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1 maximum-scale=1"
        />
      </Head>
      <LocationWrapper>
        <LoadScript googleMapsApiKey={"AIzaSyDDOOu2LtNXx2rptvrKnIEHIh8gLUy83Hs"} libraries={lib}>
            <Component {...pageProps} />
            <style jsx global>{`
              html {
                font-family: ${openSans.style.fontFamily};
              }
            `}</style>
        </LoadScript>
      </LocationWrapper>
    </>
  );
}
