import { forwardRef, useState, useEffect } from "react";
import * as Accordion from "@radix-ui/react-accordion";
import classNames from "classnames";
import Chevron from "./icons/Chevron";
import Link from "next/link";

const MenuMobile = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  useEffect(() => {
    if (isOpen) {
      document.documentElement.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "auto";
    }
  }, [isOpen]);

  return (
    <>
      <button className="text-[#2b2b2b] hover:text-[#1b1b1b] lg:hidden flex flex-col h-min w-min justify-center items-center group" onClick={toggleMenu}>
        <span
          className={`h-[2px] rounded-full w-6 my-[3px] bg-[#111111] transition ease transform duration-300 ${
            isOpen
              ? "rotate-45 translate-y-[8px]"
              : ""
          }`}
        />
        <span
          className={`h-[2px] rounded-full w-6 my-[3px] bg-[#111111] transition ease transform duration-150 ${
            isOpen ? "opacity-0" : "group-hover:opacity-100"
          }`}
        />
        <span
          className={`h-[2px] rounded-full w-6 my-[3px] bg-[#111111] transition ease transform duration-300 ${
            isOpen
              ? "-rotate-45 -translate-y-[8px]"
              : ""
          }`}
        />
      </button>
      {isOpen && (
        <nav className="bg-white flex flex-col max-w-[100vw] w-full overflow-y-scroll lg:hidden h-[calc(100vh_-_73px)] bottom-0 fixed z-[2000] left-0 right-0 pb-[52px]">
          <ul>
            <div className="flex items-center gap-8 px-6 py-4 border-b border-b-[#EEEEEE]">
              <Link href="#" className="font-semibold w-fit shrink-0 text-sm text-[#323BD9] hover:text-[#0D16B0]">Iniciar sesión</Link>
              <Link
                href="#"
                className="font-semibold text-sm w-fit shrink-0 bg-[#323BD9] hover:bg-[#0D16B0] px-4 py-[9px] text-white rounded-full"
              >Crear cuenta</Link>
            </div>
            <AccordionComponent />
            <Link className="px-6 py-4 flex items-center font-bold leading-none" href="#">Ayuda</Link>
          </ul>
          <Link href="#" className="text-white flex justify-center rounded-t-xl fixed bottom-0 left-0 right-0 font-semibold w-full py-[14px] bg-[#323BD9] z-[2100]">
            <span className="px-6">Descarga la app</span>
          </Link>
        </nav>
      )}
    </>
  );
};

const AccordionComponent = () => (
  <Accordion.Root
    className="w-full"
    type="single"
    defaultValue="item-1"
    collapsible
  >
    <AccordionItem value="item-1">
      <AccordionTrigger>Categorías</AccordionTrigger>
      <AccordionContent href="#">Industrial</AccordionContent>
      <AccordionContent href="#">Hogar</AccordionContent>
      <AccordionContent href="#">Ropa</AccordionContent>
      <AccordionContent href="#">Tecnología</AccordionContent>
    </AccordionItem>

    <AccordionItem value="item-2">
      <AccordionTrigger>Artículos</AccordionTrigger>
      <AccordionContent href="#">Tecnología</AccordionContent>
      <AccordionContent href="#">Industrial</AccordionContent>
      <AccordionContent href="#">Hogar</AccordionContent>
    </AccordionItem>

    <AccordionItem value="item-3">
      <AccordionTrigger>Servicios</AccordionTrigger>
      <AccordionContent href="#">Ropa</AccordionContent>
      <AccordionContent href="#">Hogar</AccordionContent>
      <AccordionContent href="#">Tecnología</AccordionContent>
    </AccordionItem>

    <AccordionItem value="item-4">
      <AccordionTrigger>Categorías</AccordionTrigger>
      <AccordionContent href="#">Industrial</AccordionContent>
      <AccordionContent href="#">Hogar</AccordionContent>
      <AccordionContent href="#">Ropa</AccordionContent>
      <AccordionContent href="#">Tecnología</AccordionContent>
    </AccordionItem>
  </Accordion.Root>
);

const AccordionItem = forwardRef(({ children, className, ...props }, forwardedRef) =>
  (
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

const AccordionTrigger = forwardRef(({ children, className, ...props }, forwardedRef) =>
  (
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

const AccordionContent = forwardRef(({ children, className, href, ...props }, forwardedRef) =>
  (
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
