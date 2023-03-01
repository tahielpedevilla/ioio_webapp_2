import Link from "next/link";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import Search from "./icons/Search";
import Image from "next/image";
import Chevron from "./icons/Chevron";
import ArrowRightDropdown from "./icons/ArrowRightDropdown";

const Navbar = () => {
  return (
    <header className="bg-white drop-shadow-[0px_0px_4px_rgba(0,0,0,0.25)]">
      <div className="border-b border-b-[#EEEEEE]">
        <div className="xl:container mx-auto px-6">
          <div className="h-[84px] flex items-center">
            <Link href="#">
              <Image priority="true" className="shrink-0" alt="ioio logo" src="/logo.svg" width={142} height={90} />
            </Link>
            <SearchBox />
            <div className="flex items-center gap-8">
              <Link href="#" className="font-semibold shrink-0 text-sm text-[#323BD9] hover:text-[#0D16B0]">Iniciar sesión</Link>
              <Link
                href="#"
                className="font-semibold shrink-0 text-sm bg-[#323BD9] hover:bg-[#0D16B0] px-4 py-[9px] text-white rounded-full"
              >Crear cuenta</Link>
            </div>
          </div>
        </div>
      </div>
      <nav className="bg-white">
        <div className="xl:container mx-auto px-6">
          <div className="h-[42px] flex items-center justify-center gap-14">
            <Link href="#" className="text-[#666666] hover:text-[#333333] font-semibold text-sm">Artículos</Link>
            <Link href="#" className="text-[#666666] hover:text-[#333333] font-semibold text-sm">Servicios</Link>
            <Link href="#" className="text-[#666666] hover:text-[#333333] font-semibold text-sm">Bienes Raíces</Link>
            <DropdownMenu.Root>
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
                  sideOffset={5}
                >
                  <DropdownMenu.Sub>
                    <DropdownMenu.SubTrigger className="text-sm leading-none text-[#2D2D2D] flex items-center py-4 relative font-semibold px-5 select-none outline-none data-[state=open]:bg-[#F1F1F1] data-[state=open]:text-[#2D2D2D] data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#2D2D2D] data-[highlighted]:data-[state=open]:[#F1F1F1] data-[highlighted]:data-[state=open]:text-[#2D2D2D]">
                    Categorías
                      <div className="ml-auto pl-[24px] group-data-[highlighted]:text-white">
                        <ArrowRightDropdown />
                      </div>
                    </DropdownMenu.SubTrigger>
                    <DropdownMenu.Portal>
                      <DropdownMenu.SubContent
                        className="min-w-[280px] bg-white rounded-[0px_0px_12px_12px] overflow-hidden shadow-[0px_10px_38px_-10px_rgba(22,_23,_24,_0.35),_0px_10px_20px_-15px_rgba(22,_23,_24,_0.2)] will-change-[opacity,transform] data-[side=top]:animate-slideDownAndFade data-[side=right]:animate-slideLeftAndFade data-[side=bottom]:animate-slideUpAndFade data-[side=left]:animate-slideRightAndFade"
                        sideOffset={2}
                      >
                        <DropdownMenu.Item className="text-base leading-none text-[#2D2D2D] flex items-center h-[46px] px-[5px] bg-[#F1F1F1] relative pl-[25px] select-none outline-none data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#323BD9]">
                          Industrial
                        </DropdownMenu.Item>
                        <DropdownMenu.Item className="text-base leading-none text-[#2D2D2D] flex items-center h-[46px] px-[5px] bg-[#F1F1F1] relative pl-[25px] select-none outline-none data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#323BD9]">
                          Industrial
                        </DropdownMenu.Item>
                        <DropdownMenu.Item className="text-base leading-none text-[#2D2D2D] flex items-center h-[46px] px-[5px] bg-[#F1F1F1] relative pl-[25px] select-none outline-none data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#323BD9]">
                          Industrial
                        </DropdownMenu.Item>
                        <DropdownMenu.Item className="text-base leading-none text-[#2D2D2D] flex items-center h-[46px] px-[5px] bg-[#F1F1F1] relative pl-[25px] select-none outline-none data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#323BD9]">
                          Industrial
                        </DropdownMenu.Item>
                        <DropdownMenu.Item className="text-base leading-none text-[#2D2D2D] flex items-center h-[46px] px-[5px] bg-[#F1F1F1] relative pl-[25px] select-none outline-none data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#323BD9]">
                          Industrial
                        </DropdownMenu.Item>
                      </DropdownMenu.SubContent>
                    </DropdownMenu.Portal>
                  </DropdownMenu.Sub>
                  <DropdownMenu.Sub>
                    <DropdownMenu.SubTrigger className="text-sm leading-none text-[#2D2D2D] flex items-center py-4 relative font-semibold px-5 select-none outline-none data-[state=open]:bg-[#F1F1F1] data-[state=open]:text-[#2D2D2D] data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#2D2D2D] data-[highlighted]:data-[state=open]:[#F1F1F1] data-[highlighted]:data-[state=open]:text-[#2D2D2D]">
                    Categorías
                      <div className="ml-auto pl-[24px] group-data-[highlighted]:text-white">
                        <ArrowRightDropdown />
                      </div>
                    </DropdownMenu.SubTrigger>
                    <DropdownMenu.Portal>
                      <DropdownMenu.SubContent
                        className="min-w-[280px] bg-white rounded-[0px_0px_12px_12px] overflow-hidden shadow-[0px_10px_38px_-10px_rgba(22,_23,_24,_0.35),_0px_10px_20px_-15px_rgba(22,_23,_24,_0.2)] will-change-[opacity,transform] data-[side=top]:animate-slideDownAndFade data-[side=right]:animate-slideLeftAndFade data-[side=bottom]:animate-slideUpAndFade data-[side=left]:animate-slideRightAndFade"
                        sideOffset={2}
                      >
                        <DropdownMenu.Item className="text-base leading-none text-[#2D2D2D] flex items-center h-[46px] px-[5px] bg-[#F1F1F1] relative pl-[25px] select-none outline-none data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#323BD9]">
                          Industrial
                        </DropdownMenu.Item>
                        <DropdownMenu.Item className="text-base leading-none text-[#2D2D2D] flex items-center h-[46px] px-[5px] bg-[#F1F1F1] relative pl-[25px] select-none outline-none data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#323BD9]">
                          Industrial
                        </DropdownMenu.Item>
                      </DropdownMenu.SubContent>
                    </DropdownMenu.Portal>
                  </DropdownMenu.Sub>
                  <DropdownMenu.Sub>
                    <DropdownMenu.SubTrigger className="text-sm leading-none text-[#2D2D2D] flex items-center py-4 relative font-semibold px-5 select-none outline-none data-[state=open]:bg-[#F1F1F1] data-[state=open]:text-[#2D2D2D] data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#2D2D2D] data-[highlighted]:data-[state=open]:[#F1F1F1] data-[highlighted]:data-[state=open]:text-[#2D2D2D]">
                    Categorías
                      <div className="ml-auto pl-[24px] group-data-[highlighted]:text-white">
                        <ArrowRightDropdown />
                      </div>
                    </DropdownMenu.SubTrigger>
                    <DropdownMenu.Portal>
                      <DropdownMenu.SubContent
                        className="min-w-[280px] bg-white rounded-[0px_0px_12px_12px] overflow-hidden shadow-[0px_10px_38px_-10px_rgba(22,_23,_24,_0.35),_0px_10px_20px_-15px_rgba(22,_23,_24,_0.2)] will-change-[opacity,transform] data-[side=top]:animate-slideDownAndFade data-[side=right]:animate-slideLeftAndFade data-[side=bottom]:animate-slideUpAndFade data-[side=left]:animate-slideRightAndFade"
                        sideOffset={2}
                      >
                        <DropdownMenu.Item className="text-base leading-none text-[#2D2D2D] flex items-center h-[46px] px-[5px] bg-[#F1F1F1] relative pl-[25px] select-none outline-none data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#323BD9]">
                          Industrial
                        </DropdownMenu.Item>
                        <DropdownMenu.Item className="text-base leading-none text-[#2D2D2D] flex items-center h-[46px] px-[5px] bg-[#F1F1F1] relative pl-[25px] select-none outline-none data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#323BD9]">
                          Industrial
                        </DropdownMenu.Item>
                        <DropdownMenu.Item className="text-base leading-none text-[#2D2D2D] flex items-center h-[46px] px-[5px] bg-[#F1F1F1] relative pl-[25px] select-none outline-none data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#323BD9]">
                          Industrial
                        </DropdownMenu.Item>
                      </DropdownMenu.SubContent>
                    </DropdownMenu.Portal>
                  </DropdownMenu.Sub>
                  <DropdownMenu.Sub>
                    <DropdownMenu.SubTrigger className="text-sm leading-none text-[#2D2D2D] flex items-center py-4 relative font-semibold px-5 select-none outline-none data-[state=open]:bg-[#F1F1F1] data-[state=open]:text-[#2D2D2D] data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#2D2D2D] data-[highlighted]:data-[state=open]:[#F1F1F1] data-[highlighted]:data-[state=open]:text-[#2D2D2D]">
                    Categorías
                      <div className="ml-auto pl-[24px] group-data-[highlighted]:text-white">
                        <ArrowRightDropdown />
                      </div>
                    </DropdownMenu.SubTrigger>
                    <DropdownMenu.Portal>
                      <DropdownMenu.SubContent
                        className="min-w-[280px] bg-white rounded-[0px_0px_12px_12px] overflow-hidden shadow-[0px_10px_38px_-10px_rgba(22,_23,_24,_0.35),_0px_10px_20px_-15px_rgba(22,_23,_24,_0.2)] will-change-[opacity,transform] data-[side=top]:animate-slideDownAndFade data-[side=right]:animate-slideLeftAndFade data-[side=bottom]:animate-slideUpAndFade data-[side=left]:animate-slideRightAndFade"
                        sideOffset={2}
                      >
                        <DropdownMenu.Item className="text-base leading-none text-[#2D2D2D] flex items-center h-[46px] px-[5px] bg-[#F1F1F1] relative pl-[25px] select-none outline-none data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#323BD9]">
                          Industrial
                        </DropdownMenu.Item>
                        <DropdownMenu.Item className="text-base leading-none text-[#2D2D2D] flex items-center h-[46px] px-[5px] bg-[#F1F1F1] relative pl-[25px] select-none outline-none data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#323BD9]">
                          Industrial
                        </DropdownMenu.Item>
                        <DropdownMenu.Item className="text-base leading-none text-[#2D2D2D] flex items-center h-[46px] px-[5px] bg-[#F1F1F1] relative pl-[25px] select-none outline-none data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#323BD9]">
                          Industrial
                        </DropdownMenu.Item>
                      </DropdownMenu.SubContent>
                    </DropdownMenu.Portal>
                  </DropdownMenu.Sub>
                </DropdownMenu.Content>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>
            <Link href="#" className="text-[#666666] hover:text-[#333333] font-semibold text-sm">Ayuda</Link>
            <Link href="#" className="text-[#323BD9] hover:text-[#0D16B0] font-semibold text-sm">Descargar la app</Link>
          </div>
        </div>
      </nav>
    </header>
  );
};

const SearchBox = () => {
  return (
    <form className="lg:max-w-2xl w-full px-8 mx-auto">
      <div className="relative flex items-center w-full h-[50px] rounded-full border border-[#D9D9D9] focus-within:border-[#323BD9] bg-white overflow-hidden">
        <div className="grid place-items-center h-full pr-4 pl-5 text-gray-300">
          <Search />
        </div>
        <input
          maxLength="120" autoFocus autoCapitalize="off" autoCorrect="off" autoComplete="off"
          className="peer h-full w-full outline-none placeholder:text-[#666666] text-[#111111] pr-2"
          type="text"
          id="search"
          placeholder="Busca artículos o servicios"
        />
      </div>
    </form>
  );
};

export default Navbar;
