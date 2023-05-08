import { forwardRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import * as Accordion from "@radix-ui/react-accordion";
import classNames from "classnames";
import Chevron from "./icons/Chevron";
import { useCategoriesContext } from "@/context/categories";
import { sliceCategory } from "@/utils/sliceCategory";
import { IOIO_INFO } from "config";
import AvatarFallback from "../../public/avatar-fallback.png";
import { categoryToURL } from "@/utils/transformCategoryURL";

const MenuMobile = ({ user, downloadlink }) => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  useEffect(() => {
    if (isOpen) {
      document.documentElement.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "auto";
    }

    return () => {
      document.documentElement.style.overflow = "auto";
    };
  }, [isOpen]);

  return (
    <>
      <button
        className="text-[#2b2b2b] hover:text-[#1b1b1b] lg:hidden flex flex-col h-min w-min justify-center items-center group"
        onClick={toggleMenu}
      >
        <span
          className={`h-[2px] rounded-full w-6 my-[3px] bg-[#111111] transition ease transform duration-300 ${
            isOpen ? "rotate-45 translate-y-[8px]" : ""
          }`}
        />
        <span
          className={`h-[2px] rounded-full w-6 my-[3px] bg-[#111111] transition ease transform duration-150 ${
            isOpen ? "opacity-0" : "group-hover:opacity-100"
          }`}
        />
        <span
          className={`h-[2px] rounded-full w-6 my-[3px] bg-[#111111] transition ease transform duration-300 ${
            isOpen ? "-rotate-45 -translate-y-[8px]" : ""
          }`}
        />
      </button>
      {isOpen && (
        <nav className="bg-white flex flex-col max-w-[100vw] w-full overflow-y-scroll lg:hidden h-[calc(100vh_-_73px)] bottom-0 fixed z-[2000] left-0 right-0 pb-[52px]">
          <ul>
            {!user?.uuid && (
              <div className="flex items-center gap-8 px-6 py-4 border-b border-b-[#EEEEEE]">
                <Link
                  href="/api/auth/login"
                  className="font-semibold w-fit shrink-0 text-sm text-[#323BD9] hover:text-[#0D16B0]"
                >
                  Iniciar sesión
                </Link>
                <Link
                  href="/api/auth/signup"
                  className="font-semibold text-sm w-fit shrink-0 bg-[#323BD9] hover:bg-[#0D16B0] px-4 py-[9px] text-white rounded-full"
                >
                  Crear cuenta
                </Link>
              </div>
            )}
            <AccordionComponent user={user} toggleMenu={toggleMenu} />
            <Link
              target={"_blank"}
              className="px-6 py-4 flex items-center font-bold leading-none"
              href={IOIO_INFO}
              onClick={toggleMenu}
            >
              Ayuda
            </Link>
          </ul>
          <Link
            target={"_blank"}
            href={downloadlink}
            onClick={toggleMenu}
            className="text-white flex justify-center rounded-t-xl fixed bottom-0 left-0 right-0 font-semibold w-full py-[14px] bg-[#323BD9] z-[2100]"
          >
            <span className="px-6">Descarga la app</span>
          </Link>
        </nav>
      )}
    </>
  );
};

const AccordionComponent = ({ user, toggleMenu }) => {
  const { categories } = useCategoriesContext();

  return (
    <Accordion.Root className="w-full" type="single" collapsible>
      {user?.uuid && (
        <AccordionItem value="user">
          <AccordionTrigger>
            <div
              className="inline-flex items-center gap-2"
              aria-label="Customise options"
            >
              <Image
                className="rounded-full aspect-square object-cover"
                src={user.image || AvatarFallback}
                alt={"avatar " + user.name}
                height={40}
                width={40}
              />
              <div className="flex flex-col text-base justify-start items-start outline-none ">
                <span className="font-semibold text-[#111111] hover:text-[#333333] text-lg">{user.user.first_name + " " + user.user.last_name}</span>
                {user.subscriptions[0] && <span className="text-[#7A37E6] text-xs font-normal">{"Suscripcion activa a " + user.subscriptions[0].name}</span>}
              </div>
            </div>
          </AccordionTrigger>
          <AccordionContent onClick={toggleMenu} href="/my-profile">Mi perfil</AccordionContent>
          <AccordionContent onClick={toggleMenu} href="/my-profile/edit">Editar perfil</AccordionContent>
          <AccordionContent onClick={toggleMenu} href="/my-profile/rentals">Mis rentas</AccordionContent>
          <AccordionContent onClick={toggleMenu} href="/api/auth/logout">Cerrar sesión</AccordionContent>
        </AccordionItem>
      )}

      <AccordionItem value="item-1">
        <AccordionTrigger>Artículos</AccordionTrigger>
        {categories &&
          categories.map((category, index) => {
            const subCategory = sliceCategory(category.indexable_filter);
            if (subCategory[0] === "Items" && subCategory[1]) {
              const url = categoryToURL(category.indexable_filter);
              return (
                <AccordionContent key={index} onClick={toggleMenu} href={`/search?category=${url}`} >
                  {category.translations.name}
                </AccordionContent>
              );
            }
            return null;
          })}
      </AccordionItem>

      <AccordionItem value="item-2">
        <AccordionTrigger>Servicios y talentos</AccordionTrigger>
        {categories &&
          categories.map((category, index) => {
            const subCategory = sliceCategory(category.indexable_filter);
            if (subCategory[0] === "Services and Talents" && subCategory[1]) {
              const url = categoryToURL(category.indexable_filter);
              return (
                <AccordionContent key={index} onClick={toggleMenu} href={`/search?category=${url}`}>
                  {category.translations.name}
                </AccordionContent>
              );
            }
            return null;
          })}
      </AccordionItem>

      <AccordionItem value="item-3">
        <AccordionTrigger>Bienes raices</AccordionTrigger>
        {categories &&
          categories.map((category, index) => {
            const subCategory = sliceCategory(category.indexable_filter);
            if (subCategory[0] === "Real Estate" && subCategory[1]) {
              const url = categoryToURL(category.indexable_filter);
              return (
                <AccordionContent key={index} onClick={toggleMenu} href={`/search?category=${url}`}>
                  {category.translations.name}
                </AccordionContent>
              );
            }
            return null;
          })}
      </AccordionItem>
    </Accordion.Root>
  );
};

const AccordionItem = forwardRef(({ children, className, ...props }, forwardedRef) => (
  <Accordion.Item
    className={classNames(
      "focus-within:shadow-black/10 mt-px overflow-hidden first:mt-0 focus-within:relative focus-within:z-10 focus-within:shadow-[0_0_0_2px]",
      className
    )}
    {...props}
    ref={forwardedRef}
  >
    {children}
  </Accordion.Item>
));

const AccordionTrigger = forwardRef(({ children, className, ...props }, forwardedRef) => (
  <Accordion.Header className="flex">
    <Accordion.Trigger
      className={classNames(
        "text-[#2D2D2D] shadow-black/10 group flex flex-1 cursor-default items-center justify-between bg-white px-6 py-4 font-bold leading-none shadow-[0_1px_0] outline-none",
        className
      )}
      {...props}
      ref={forwardedRef}
    >
      {children}
      <Chevron
        className="ease-[cubic-bezier(0.87,_0,_0.13,_1)] transition-transform duration-300 group-data-[state=open]:rotate-180"
        aria-hidden
      />
    </Accordion.Trigger>
  </Accordion.Header>
));

const AccordionContent = forwardRef(({ children, className, href, ...props }, forwardedRef) => (
  <Accordion.Content
    className={classNames(
      "text-[#2D2D2D] bg-white data-[state=open]:animate-slideDown data-[state=closed]:animate-slideUp overflow-hidden text-sm",
      className
    )}
    {...props}
    ref={forwardedRef}
  >
    <div className="pl-10 pr-4 py-3">
      <Link href={href}>{children}</Link>
    </div>
  </Accordion.Content>
));

export default MenuMobile;
