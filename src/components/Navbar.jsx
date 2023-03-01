import Link from "next/link";
import Search from "./icons/Search";
import Image from "next/image";

const Navbar = () => {
  return (
    <header className="bg-white">
      <div className="border-b border-b-[#EEEEEE]">
        <div className="container mx-auto px-6">
          <div className="h-[84px] flex items-center">
            <Link href="#">
              <Image src="/logo.svg" width={142} height={90} />
            </Link>
            <div className="max-w-2xl w-full mx-auto">
              <div className="relative flex items-center w-full h-[60px] rounded-full border border-[#D9D9D9] focus-within:border-[#323BD9] bg-white overflow-hidden">
                <div className="grid place-items-center h-full pr-4 pl-5 text-gray-300">
                  <Search/>
                </div>
                <input
                  className="peer h-full w-full outline-none text-lg placeholder:text-[#666666] text-[#111111] pr-2"
                  type="text"
                  id="search"
                  placeholder="Busca artículos o servicios" />
              </div>
            </div>
            <div className="flex items-center gap-8">
              <Link href="#" className="font-semibold text-[#323BD9]">Iniciar sesión</Link>
              <Link href="#" className="font-semibold bg-[#323BD9] px-4 py-[9px] text-white rounded-full">Crear cuenta</Link>
            </div>
          </div>
        </div>
      </div>
      <nav>NAV</nav>
    </header>
  );
};

export default Navbar;
