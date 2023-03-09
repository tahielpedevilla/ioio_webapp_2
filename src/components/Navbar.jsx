import Link from "next/link";
import Image from "next/image";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import Search from "./icons/Search";
import Chevron from "./icons/Chevron";
import ArrowRightDropdown from "./icons/ArrowRightDropdown";
import MenuMobile from "./MenuMobile";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

const Navbar = () => {
  return (
    <header className="bg-white shadow-[0px_1px_0px_0px_rgba(0,0,0,10%)] relative">
      <div className="border-b border-b-[rgba(0,0,0,5%)]">
        <div className="xl:container mx-auto px-6">
          <div className="h-[72px] lg:h-[84px] flex items-center justify-between">
            <Link href="/">
              <Image priority="true" className="max-w-full h-auto object-contain hidden lg:inline" alt="ioio logo" src="/logo.svg" width={142} height={90} />
              <Image priority="true" className="max-w-full h-auto object-contain lg:hidden" src="/isotipo.svg" alt="isotipo ioio" width={33} height={23} />
            </Link>
            <SearchBox />
            <div className="hidden items-center gap-8 lg:flex">
              <Link href="#" className="font-semibold shrink-0 text-sm text-[#323BD9] hover:text-[#0D16B0]">Iniciar sesión</Link>
              <Link
                href="#"
                className="font-semibold shrink-0 text-sm bg-[#323BD9] hover:bg-[#0D16B0] px-4 py-[9px] text-white rounded-full"
              >Crear cuenta</Link>
            </div>
            <MenuMobile />
          </div>
        </div>
      </div>
      <nav className="bg-white hidden lg:block">
        <div className="xl:container mx-auto px-6">
          <ul className="h-[42px] flex items-center justify-center gap-14">
            <Link href="#" className="text-[#666666] hover:text-[#333333] font-semibold text-sm">Artículos</Link>
            <Link href="#" className="text-[#666666] hover:text-[#333333] font-semibold text-sm">Servicios</Link>
            <Link href="#" className="text-[#666666] hover:text-[#333333] font-semibold text-sm">Bienes Raíces</Link>
            <Dropdown />
            <Link href="#" className="text-[#666666] hover:text-[#333333] font-semibold text-sm">Ayuda</Link>
            <Link href="#" className="text-[#323BD9] hover:text-[#0D16B0] font-semibold text-sm">Descargar la app</Link>
          </ul>
        </div>
      </nav>
    </header>
  );
};

const Dropdown = () => {
  return (
    <DropdownMenu.Root className="font-sans">
      <DropdownMenu.Trigger asChild>
        <button
          className="inline-flex items-center text-sm justify-center outline-none gap-2 font-semibold text-[#666666] hover:text-[#333333]"
          aria-label="Customise options"
        >
          <span>Otras categorías</span>
          <Chevron />
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          className="min-w-[360px] bg-white overflow-hidden rounded-[0px_0px_0px_12px] shadow-[0px_10px_38px_-10px_rgba(22,_23,_24,_0.35),_0px_10px_20px_-15px_rgba(22,_23,_24,_0.2)] will-change-[opacity,transform] data-[side=top]:animate-slideDownAndFade data-[side=right]:animate-slideLeftAndFade data-[side=bottom]:animate-slideUpAndFade data-[side=left]:animate-slideRightAndFade"
          sideOffset={11}
        >
          <DropdownMenu.Sub>
            <DropdownMenu.SubTrigger className="text-sm leading-none text-[#2D2D2D] flex items-center py-4 relative font-bold px-5 select-none outline-none data-[state=open]:bg-[#F1F1F1] data-[state=open]:text-[#2D2D2D] data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#2D2D2D] data-[highlighted]:data-[state=open]:[#F1F1F1] data-[highlighted]:data-[state=open]:text-[#2D2D2D]">
                    Categorías
              <div className="ml-auto pl-[24px] group-data-[highlighted]:text-white">
                <ArrowRightDropdown />
              </div>
            </DropdownMenu.SubTrigger>
            <DropdownMenu.Portal>
              <DropdownMenu.SubContent
                className="min-w-[280px] bg-white rounded-[0px_0px_12px_12px] overflow-hidden shadow-[0px_10px_38px_-10px_rgba(22,_23,_24,_0.35),_0px_10px_20px_-15px_rgba(22,_23,_24,_0.2)] will-change-[opacity,transform] data-[side=top]:animate-slideDownAndFade data-[side=right]:animate-slideLeftAndFade data-[side=bottom]:animate-slideUpAndFade data-[side=left]:animate-slideRightAndFade"
              >
                <DropdownMenu.Item className="text-sm leading-none text-[#2D2D2D] flex items-center h-[46px] px-[5px] bg-[#F1F1F1] relative pl-[25px] select-none outline-none data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#323BD9]">
                  <Link className="flex items-center w-full h-full" href="#">m</Link>
                </DropdownMenu.Item>
                <DropdownMenu.Item className="text-sm leading-none text-[#2D2D2D] flex items-center h-[46px] px-[5px] bg-[#F1F1F1] relative pl-[25px] select-none outline-none data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#323BD9]">
                  <Link className="flex items-center w-full h-full" href="#">Industrial</Link>
                </DropdownMenu.Item>
                <DropdownMenu.Item className="text-sm leading-none text-[#2D2D2D] flex items-center h-[46px] px-[5px] bg-[#F1F1F1] relative pl-[25px] select-none outline-none data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#323BD9]">
                  <Link className="flex items-center w-full h-full" href="#">Industrial</Link>
                </DropdownMenu.Item>
                <DropdownMenu.Item className="text-sm leading-none text-[#2D2D2D] flex items-center h-[46px] px-[5px] bg-[#F1F1F1] relative pl-[25px] select-none outline-none data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#323BD9]">
                  <Link className="flex items-center w-full h-full" href="#">Industrial</Link>
                </DropdownMenu.Item>
                <DropdownMenu.Item className="text-sm leading-none text-[#2D2D2D] flex items-center h-[46px] px-[5px] bg-[#F1F1F1] relative pl-[25px] select-none outline-none data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#323BD9]">
                  <Link className="flex items-center w-full h-full" href="#">Industrial</Link>
                </DropdownMenu.Item>
              </DropdownMenu.SubContent>
            </DropdownMenu.Portal>
          </DropdownMenu.Sub>
          <DropdownMenu.Sub>
            <DropdownMenu.SubTrigger className="text-sm leading-none text-[#2D2D2D] flex items-center py-4 relative font-bold px-5 select-none outline-none data-[state=open]:bg-[#F1F1F1] data-[state=open]:text-[#2D2D2D] data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#2D2D2D] data-[highlighted]:data-[state=open]:[#F1F1F1] data-[highlighted]:data-[state=open]:text-[#2D2D2D]">
                    Categorías
              <div className="ml-auto pl-[24px] group-data-[highlighted]:text-white">
                <ArrowRightDropdown />
              </div>
            </DropdownMenu.SubTrigger>
            <DropdownMenu.Portal>
              <DropdownMenu.SubContent
                className="min-w-[280px] bg-white rounded-[0px_0px_12px_12px] overflow-hidden shadow-[0px_10px_38px_-10px_rgba(22,_23,_24,_0.35),_0px_10px_20px_-15px_rgba(22,_23,_24,_0.2)] will-change-[opacity,transform] data-[side=top]:animate-slideDownAndFade data-[side=right]:animate-slideLeftAndFade data-[side=bottom]:animate-slideUpAndFade data-[side=left]:animate-slideRightAndFade"
              >
                <DropdownMenu.Item className="text-sm leading-none text-[#2D2D2D] flex items-center h-[46px] px-[5px] bg-[#F1F1F1] relative pl-[25px] select-none outline-none data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#323BD9]">
                  <Link className="flex items-center w-full h-full" href="#">Industrial</Link>
                </DropdownMenu.Item>
                <DropdownMenu.Item className="text-sm leading-none text-[#2D2D2D] flex items-center h-[46px] px-[5px] bg-[#F1F1F1] relative pl-[25px] select-none outline-none data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#323BD9]">
                  <Link className="flex items-center w-full h-full" href="#">Industrial</Link>
                </DropdownMenu.Item>
              </DropdownMenu.SubContent>
            </DropdownMenu.Portal>
          </DropdownMenu.Sub>
          <DropdownMenu.Sub>
            <DropdownMenu.SubTrigger className="text-sm leading-none text-[#2D2D2D] flex items-center py-4 relative font-bold px-5 select-none outline-none data-[state=open]:bg-[#F1F1F1] data-[state=open]:text-[#2D2D2D] data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#2D2D2D] data-[highlighted]:data-[state=open]:[#F1F1F1] data-[highlighted]:data-[state=open]:text-[#2D2D2D]">
                    Categorías
              <div className="ml-auto pl-[24px] group-data-[highlighted]:text-white">
                <ArrowRightDropdown />
              </div>
            </DropdownMenu.SubTrigger>
            <DropdownMenu.Portal>
              <DropdownMenu.SubContent
                className="min-w-[280px] bg-white rounded-[0px_0px_12px_12px] overflow-hidden shadow-[0px_10px_38px_-10px_rgba(22,_23,_24,_0.35),_0px_10px_20px_-15px_rgba(22,_23,_24,_0.2)] will-change-[opacity,transform] data-[side=top]:animate-slideDownAndFade data-[side=right]:animate-slideLeftAndFade data-[side=bottom]:animate-slideUpAndFade data-[side=left]:animate-slideRightAndFade"
              >
                <DropdownMenu.Item className="text-sm leading-none text-[#2D2D2D] flex items-center h-[46px] px-[5px] bg-[#F1F1F1] relative pl-[25px] select-none outline-none data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#323BD9]">
                  <Link className="flex items-center w-full h-full" href="#">Industrial</Link>
                </DropdownMenu.Item>
                <DropdownMenu.Item className="text-sm leading-none text-[#2D2D2D] flex items-center h-[46px] px-[5px] bg-[#F1F1F1] relative pl-[25px] select-none outline-none data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#323BD9]">
                  <Link className="flex items-center w-full h-full" href="#">Industrial</Link>
                </DropdownMenu.Item>
                <DropdownMenu.Item className="text-sm leading-none text-[#2D2D2D] flex items-center h-[46px] px-[5px] bg-[#F1F1F1] relative pl-[25px] select-none outline-none data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#323BD9]">
                  <Link className="flex items-center w-full h-full" href="#">Industrial</Link>
                </DropdownMenu.Item>
              </DropdownMenu.SubContent>
            </DropdownMenu.Portal>
          </DropdownMenu.Sub>
          <DropdownMenu.Sub>
            <DropdownMenu.SubTrigger className="text-sm leading-none text-[#2D2D2D] flex items-center py-4 relative font-bold px-5 select-none outline-none data-[state=open]:bg-[#F1F1F1] data-[state=open]:text-[#2D2D2D] data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#2D2D2D] data-[highlighted]:data-[state=open]:[#F1F1F1] data-[highlighted]:data-[state=open]:text-[#2D2D2D]">
                    Categorías
              <div className="ml-auto pl-[24px] group-data-[highlighted]:text-white">
                <ArrowRightDropdown />
              </div>
            </DropdownMenu.SubTrigger>
            <DropdownMenu.Portal>
              <DropdownMenu.SubContent
                className="min-w-[280px] bg-white rounded-[0px_0px_12px_12px] overflow-hidden shadow-[0px_10px_38px_-10px_rgba(22,_23,_24,_0.35),_0px_10px_20px_-15px_rgba(22,_23,_24,_0.2)] will-change-[opacity,transform] data-[side=top]:animate-slideDownAndFade data-[side=right]:animate-slideLeftAndFade data-[side=bottom]:animate-slideUpAndFade data-[side=left]:animate-slideRightAndFade"
              >
                <DropdownMenu.Item className="text-sm leading-none text-[#2D2D2D] flex items-center h-[46px] px-[5px] bg-[#F1F1F1] relative pl-[25px] select-none outline-none data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#323BD9]">
                  <Link className="flex items-center w-full h-full" href="#">Industrial</Link>
                </DropdownMenu.Item>
                <DropdownMenu.Item className="text-sm leading-none text-[#2D2D2D] flex items-center h-[46px] px-[5px] bg-[#F1F1F1] relative pl-[25px] select-none outline-none data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#323BD9]">
                  <Link className="flex items-center w-full h-full" href="#">Industrial</Link>
                </DropdownMenu.Item>
                <DropdownMenu.Item className="text-sm leading-none text-[#2D2D2D] flex items-center h-[46px] px-[5px] bg-[#F1F1F1] relative pl-[25px] select-none outline-none data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#323BD9]">
                  <Link className="flex items-center w-full h-full" href="#">Industrial</Link>
                </DropdownMenu.Item>
              </DropdownMenu.SubContent>
            </DropdownMenu.Portal>
          </DropdownMenu.Sub>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
};

const SearchBox = () => {
  const router = useRouter();
  const [search, setSearch] = useState("");

  useEffect(() => {
    const { q } = router.query;
    console.log(router.query);
    if (q) {
      setSearch(q);
    }
  }, []);

  const handleOnSubmit = (e) => {
    e.preventDefault();
    router.push(`/search?q=${encodeURIComponent(e.target.search.value)}`);
  };

  return (
    <form className="md:max-w-xl xl:max-w-2xl w-full px-4 flex-1" onSubmit={handleOnSubmit}>
      <div className="relative flex items-center text-sm lg:text-base w-full h-[40px] lg:h-[50px] rounded-full border border-[#D9D9D9] focus-within:border-[#323BD9] bg-white overflow-hidden">
        <div className="grid place-items-center h-full pr-4 pl-4 lg:pl-5 text-gray-300">
          <Search />
        </div>
        <input
          maxLength="120" autoCapitalize="off" autoCorrect="off" autoComplete="off"
          className="peer h-full w-full outline-none placeholder:text-[#666666] text-[#111111] pr-2"
          type="text"
          id="search"
          name="search"
          placeholder="Busca artículos o servicios"
          defaultValue={search}
        />
      </div>
    </form>
  );
};

export default Navbar;
