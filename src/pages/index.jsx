import Head from "next/head";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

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
        <p className="bg-violet-300 h-48 text-gray-700">Hello IOIO</p>
        <Footer />
      </div>
    </>
  );
};

export default Home;
