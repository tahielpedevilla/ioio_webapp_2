import { getCategories } from "@/services/categories";
import { getHomeData } from "@/services/homeData";

import Head from "next/head";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EmblaCarousel from "@/components/BannerCarousel";

const OPTIONS = {};
const SLIDE_COUNT = 5;
const SLIDES = Array.from(Array(SLIDE_COUNT).keys());

const Home = () => {
  return (
    <>
      <Head>
        <title>ioio | Renta TODO lo que quieras</title>
        <meta
          name="description"
          content="Genera ingresos extras poniendo en renta tus artículos. Renta fácil, seguro y rápido."
        />
      </Head>
      <div>
        <Navbar />
        <main className="bg-[#FBFBFB]">
          <div className="xl:container px-6 mx-auto">
            <div className="relative">
              <EmblaCarousel slides={SLIDES} options={OPTIONS} />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export const getServerSideProps = async () => {
  const homeData = await getHomeData();
  const categories = await getCategories();

  return {
    props: {
      homeData,
      categories
    }
  };
};

export default Home;
