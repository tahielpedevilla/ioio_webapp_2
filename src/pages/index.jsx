import Head from "next/head";
import Navbar from "../components/Navbar";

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
        <p>Hello IOIO</p>
      </div>
    </>
  );
};

export default Home;
