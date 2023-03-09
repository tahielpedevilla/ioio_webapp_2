import { getCategories } from "@/services/categories";
import { getHomeData } from "@/services/homeData";

import Head from "next/head";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BannerCarousel from "@/components/BannerCarousel";
import CategoryCarousel from "@/components/CategoryCarousel";
import ProductCarousel from "@/components/ProductCarousel";

const SLIDES = Array.from(Array(8).keys());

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
      <>
        <Navbar />
        <main className="bg-[#FBFBFB] pb-16">
          <div className="xl:container px-6 mx-auto">
            <div className="relative">
              <BannerCarousel slides={SLIDES} />
            </div>
            <div className="mt-6 lg:mt-11">
              <h2 className="font-bold text-lg lg:text-2xl text-black">Lo más popular</h2>
              <div className="relative">
                <ProductCarousel slides={SLIDES} />
              </div>
            </div>
            <div className="mt-6 lg:mt-11">
              <h2 className="font-bold text-lg lg:text-2xl text-black">Lo más nuevo</h2>
              <div className="relative">
                <ProductCarousel slides={SLIDES} />
              </div>
            </div>
            <div className="mt-6 lg:mt-11">
              <h2 className="font-bold text-lg lg:text-2xl text-black">Categorías</h2>
              <div className="relative">
                <CategoryCarousel slides={SLIDES} />
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </>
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
