import { getCategories } from "@/services/categories";
import { getHomeData } from "@/services/homeData";
import { useLocationContext } from "@/context/location";
import Head from "next/head";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Home = ({ hameData, categories }) => {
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
      <div>
        <Navbar />
        <p className="bg-violet-300 h-48 text-gray-700">Hello IOIO</p>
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
      categories,
    },
  };
};

export default Home;
