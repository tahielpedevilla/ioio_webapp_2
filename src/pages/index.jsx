import { getCategories } from "@/services/categories";
import { getHomeData } from "@/services/homeData";

import Head from "next/head";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BannerCarousel from "@/components/BannerCarousel";
import CategoryCarousel from "@/components/CategoryCarousel";
import ProductCarousel from "@/components/ProductCarousel";
import { useLocationContext } from "@/context/location";

const Home = ({
  homeSections,
  categories
}) => {
  const { location } = useLocationContext();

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
        <Navbar categories={categories} />
        <main className="bg-[#FBFBFB] pb-16">
          <div className="xl:container px-6 mx-auto">
            {homeSections.map((section, index) => {
              if (section.groupLayout === "SLIDER") {
                return (
                  <div key={index} className="relative">
                    <BannerCarousel slides={section.items} />
                  </div>
                );
              }
              if (section.groupLayout === "HLIST" && section.action === "nearby" && !location.position) return null;
              if (section.groupLayout === "HLIST" && section.action) {
                return (
                  <div key={index} className="mt-6 lg:mt-11">
                    <h2 className="font-bold text-lg lg:text-2xl text-black">{section.name}</h2>
                    <div className="relative">
                      <ProductCarousel action={section.action} location={location} />
                    </div>
                  </div>
                );
              }
              if (section.action === "categories") {
                return (
                  <div key={index} className="mt-6 lg:mt-11">
                    <h2 className="font-bold text-lg lg:text-2xl text-black">{section.name}</h2>
                    <div className="relative">
                      <CategoryCarousel slides={categories} />
                    </div>
                  </div>
                );
              }
              return null;
            })}
          </div>
        </main>
        <Footer />
      </>
    </>
  );
};

export const getServerSideProps = async () => {
  const homeSections = await getHomeData();
  const categories = await getCategories();

  return {
    props: {
      homeSections,
      categories
    }
  };
};

export default Home;
