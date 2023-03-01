import "../styles/global.css";
import { Open_Sans } from "@next/font/google";
import { LocationWrapper } from "@/context/location";
import Head from "next/head";

const openSans = Open_Sans({
  subsets: ["latin"]
});

export default function App ({ Component, pageProps }) {
  return (
    <div>
      <Head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1 maximum-scale=1"
        />
      </Head>
      <LocationWrapper>
        <main className={openSans.className}>
          <Component {...pageProps} />
        </main>
      </LocationWrapper>
    </div>
  );
}
