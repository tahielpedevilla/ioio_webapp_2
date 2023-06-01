import Link from "next/link";
import Image from "next/image";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import Search from "./icons/Search";
import Chevron from "./icons/Chevron";
import ArrowRightDropdown from "./icons/ArrowRightDropdown";
import MenuMobile from "./MenuMobile";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { useCategoriesContext } from "@/context/categories";
import { isIOS, isMacOs } from "react-device-detect";
import { APP_STORE_LINK, PLAY_STORE_LINK, IOIO_SUPPORT, IOIO_INFO, IOIO_TERMS } from "config";
import { sliceCategory } from "@/utils/sliceCategory";
import AvatarFallback from "../../public/avatar-fallback.png";
import Isotipo from "../../public/isotipo.svg";
import Logo from "../../public/logo.svg";
import { getUserData, getUserNotifications, readNotification } from "@/services/myProfile";
import { useUser } from "@auth0/nextjs-auth0/client";
import { categoryToURL } from "@/utils/transformCategoryURL";
import Notifications from "./icons/Notifications";

const Navbar = () => {
  const [userData, setUserData] = useState(undefined);
  const [accessToken, setAccesstoken] = useState(undefined);
  const { user } = useUser();

  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  useEffect(() => {
    if (user) {
      getUserData().then((response) => {
        setUserData(response.userData);
        setAccesstoken(response.accessToken);
      });
    }
  }, [user]);

  const downloadlink = isIOS || isMacOs ? APP_STORE_LINK : PLAY_STORE_LINK;

  return (
    <header className="bg-white shadow-[0px_1px_0px_0px_rgba(0,0,0,10%)] relative">
      <div className="border-b border-b-[rgba(0,0,0,5%)]">
        <div className="xl:container mx-auto px-6">
          <div className="h-[72px] lg:h-[84px] flex items-center justify-between">
            <Link href="/">
              <Image
                priority="true"
                className="max-w-full h-auto object-contain hidden lg:inline"
                alt="ioio logo"
                src={Logo}
                width={142}
                height={90}
              />
              <Image
                priority="true"
                className="max-w-full h-auto object-contain lg:hidden"
                alt="isotipo ioio"
                src={Isotipo}
                width={33}
                height={23}
              />
            </Link>
            <SearchBox />
            <div className="flex flex-row items-center justify-around gap-6">
              {userData && <NotificationsMenu accessToken={accessToken} />}
              {!userData
                ? (
                  <div className="hidden items-center gap-8 lg:flex">
                    <Link
                      href="/api/auth/login"
                      className="font-semibold shrink-0 text-sm text-[#323BD9] hover:text-[#0D16B0]"
                    >
                      Iniciar sesión
                    </Link>
                    <Link
                      href="/api/auth/signup"
                      className="font-semibold shrink-0 text-sm bg-[#323BD9] hover:bg-[#0D16B0] px-4 py-[9px] text-white rounded-full"
                    >
                      Crear cuenta
                    </Link>
                  </div>
                )
                : (
                  <div className="hidden items-center gap-8 lg:flex">
                    <DropdownMenu.Root className="font-sans" open={isOpen}>
                      <DropdownMenu.Trigger asChild onClick={toggleMenu}>
                        <button
                          className="inline-flex items-center text-base justify-center outline-none gap-2 font-semibold text-[#111111] hover:text-[#333333]"
                          aria-label="Customise options"
                        >
                          <Image
                            className="rounded-full aspect-square overflow-hidden object-cover"
                            src={userData.image || AvatarFallback}
                            alt={"avatar " + userData.user.first_name}
                            height={40}
                            width={40}
                          />
                          <span>{userData.user.first_name}</span>
                          <Chevron />
                        </button>
                      </DropdownMenu.Trigger>
                      <DropdownMenu.Portal>
                        <DropdownMenu.Content
                          onPointerDownOutside={toggleMenu}
                          onEscapeKeyDown={toggleMenu}
                          className="bg-white w-full overflow-hidden rounded-[12px] shadow-[0px_10px_38px_-10px_rgba(22,_23,_24,_0.35),_0px_10px_20px_-15px_rgba(22,_23,_24,_0.2)] will-change-[opacity,transform] data-[side=top]:animate-slideDownAndFade data-[side=right]:animate-slideLeftAndFade data-[side=bottom]:animate-slideUpAndFade data-[side=left]:animate-slideRightAndFade"
                          sideOffset={5}
                        >
                          <DropdownMenu.Item className="text-sm w-full leading-none text-[#2D2D2D] flex items-center relative font-normal select-none outline-none data-[state=open]:bg-[#F1F1F1] data-[state=open]:text-[#2D2D2D] data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#2D2D2D] data-[highlighted]:data-[state=open]:[#F1F1F1] data-[highlighted]:data-[state=open]:text-[#2D2D2D]">
                            <div className="inline-flex items-center gap-2 py-3 px-5 w-full h-full">
                              <Image
                                className="rounded-full aspect-square object-cover"
                                src={userData.image || AvatarFallback}
                                alt={"avatar " + userData.user.first_name}
                                height={40}
                                width={40}
                              />
                              <div className="flex flex-col text-base justify-start items-start outline-none ">
                                <span className="font-semibold text-[#111111] hover:text-[#333333] text-lg">
                                  {userData.user.first_name + " " + userData.user.last_name}
                                </span>
                                {userData.subscriptions[0] && (
                                  <span className="text-[#7A37E6] text-xs font-normal">
                                    {"Suscripcion activa a " + userData.subscriptions[0].name}
                                  </span>
                                )}
                              </div>
                            </div>
                          </DropdownMenu.Item>
                          <DropdownMenu.Separator className="w-full h-[1px] bg-[#F1F1F1]" />
                          <DropdownMenu.Item className="text-sm w-full leading-none text-[#2D2D2D] flex items-center relative font-normal select-none outline-none data-[state=open]:bg-[#F1F1F1] data-[state=open]:text-[#2D2D2D] data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#2D2D2D] data-[highlighted]:data-[state=open]:[#F1F1F1] data-[highlighted]:data-[state=open]:text-[#2D2D2D] hover:bg-[#F1F1F1]">
                            <Link
                              onClick={toggleMenu}
                              href="/my-profile"
                              className="py-4 px-5 w-full h-full"
                            >
                              Mi perfil
                            </Link>
                          </DropdownMenu.Item>
                          <DropdownMenu.Separator className="w-full h-[1px] bg-[#F1F1F1]" />
                          <DropdownMenu.Item className="text-sm w-full leading-none text-[#2D2D2D] flex items-center relative font-normal select-none outline-none data-[state=open]:bg-[#F1F1F1] data-[state=open]:text-[#2D2D2D] data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#2D2D2D] data-[highlighted]:data-[state=open]:[#F1F1F1] data-[highlighted]:data-[state=open]:text-[#2D2D2D] hover:bg-[#F1F1F1]">
                            <Link
                              onClick={toggleMenu}
                              href="/my-profile/edit"
                              className="py-4 px-5 w-full h-full"
                            >
                              Editar perfil
                            </Link>
                          </DropdownMenu.Item>
                          <DropdownMenu.Separator className="w-full h-[1px] bg-[#F1F1F1]" />
                          <DropdownMenu.Item className="text-sm w-full leading-none text-[#2D2D2D] flex items-center relative font-normal select-none outline-none data-[state=open]:bg-[#F1F1F1] data-[state=open]:text-[#2D2D2D] data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#2D2D2D] data-[highlighted]:data-[state=open]:[#F1F1F1] data-[highlighted]:data-[state=open]:text-[#2D2D2D] hover:bg-[#F1F1F1]">
                            <Link
                              onClick={toggleMenu}
                              href="/my-profile/rentals"
                              className="py-4 px-5 w-full h-full"
                            >
                              Mis rentas
                            </Link>
                          </DropdownMenu.Item>
                          <DropdownMenu.Separator className="w-full h-[1px] bg-[#F1F1F1]" />
                          <DropdownMenu.Item className="text-sm w-full leading-none text-[#2D2D2D] flex items-center relative font-normal select-none outline-none data-[state=open]:bg-[#F1F1F1] data-[state=open]:text-[#2D2D2D] data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#2D2D2D] data-[highlighted]:data-[state=open]:[#F1F1F1] data-[highlighted]:data-[state=open]:text-[#2D2D2D] hover:bg-[#F1F1F1]">
                            <Link
                              onClick={toggleMenu}
                              target="_blank"
                              href={IOIO_INFO}
                              className="py-4 px-5 w-full h-full"
                            >
                              Acerca de IOIO
                            </Link>
                          </DropdownMenu.Item>
                          <DropdownMenu.Separator className="w-full h-[1px] bg-[#F1F1F1]" />
                          <DropdownMenu.Item className="text-sm w-full leading-none text-[#2D2D2D] flex items-center relative font-normal select-none outline-none data-[state=open]:bg-[#F1F1F1] data-[state=open]:text-[#2D2D2D] data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#2D2D2D] data-[highlighted]:data-[state=open]:[#F1F1F1] data-[highlighted]:data-[state=open]:text-[#2D2D2D] hover:bg-[#F1F1F1]">
                            <Link
                              onClick={toggleMenu}
                              target="_blank"
                              href={IOIO_TERMS}
                              className="py-4 px-5 w-full h-full"
                            >
                              Términos y condiciones
                            </Link>
                          </DropdownMenu.Item>
                          <DropdownMenu.Separator className="w-full h-[1px] bg-[#F1F1F1]" />
                          <DropdownMenu.Item className="text-sm w-full leading-none text-[#2D2D2D] flex items-center relative font-normal select-none outline-none data-[state=open]:bg-[#F1F1F1] data-[state=open]:text-[#2D2D2D] data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#2D2D2D] data-[highlighted]:data-[state=open]:[#F1F1F1] data-[highlighted]:data-[state=open]:text-[#2D2D2D] hover:bg-[#F1F1F1]">
                            <Link
                              onClick={toggleMenu}
                              target="_blank"
                              href={IOIO_SUPPORT}
                              className="py-4 px-5 w-full h-full"
                            >
                              Ayuda
                            </Link>
                          </DropdownMenu.Item>
                          <DropdownMenu.Separator className="w-full h-[1px] bg-[#F1F1F1]" />
                          <DropdownMenu.Item className="text-sm w-full leading-none text-[#2D2D2D] flex items-center relative font-normal select-none outline-none data-[state=open]:bg-[#F1F1F1] data-[state=open]:text-[#2D2D2D] data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#2D2D2D] data-[highlighted]:data-[state=open]:[#F1F1F1] data-[highlighted]:data-[state=open]:text-[#2D2D2D] hover:bg-[#F1F1F1]">
                            <Link
                              onClick={toggleMenu}
                              href="/api/auth/logout"
                              className="py-4 px-5 w-full h-full"
                            >
                              Cerrar sesion
                            </Link>
                          </DropdownMenu.Item>
                        </DropdownMenu.Content>
                      </DropdownMenu.Portal>
                    </DropdownMenu.Root>
                  </div>
                )}
              <MenuMobile user={userData} downloadlink={downloadlink} />
            </div>
          </div>
        </div>
      </div>
      <nav className="bg-white hidden lg:block">
        <div className="xl:container mx-auto px-6">
          <ul className="h-[42px] flex items-center justify-center gap-14">
            <Link
              href="/search?category=items"
              className="text-[#666666] hover:text-[#333333] font-semibold text-sm"
            >
              Artículos
            </Link>
            <Link
              href="/search?category=services%20and%20talents"
              className="text-[#666666] hover:text-[#333333] font-semibold text-sm"
            >
              Servicios
            </Link>
            <Link
              href="/search?category=real%20estate"
              className="text-[#666666] hover:text-[#333333] font-semibold text-sm"
            >
              Bienes Raíces
            </Link>
            <Dropdown />
            <Link
              href={IOIO_SUPPORT}
              target={"_blank"}
              className="text-[#666666] hover:text-[#333333] font-semibold text-sm"
            >
              Ayuda
            </Link>
            <Link
              href={downloadlink}
              target={"_blank"}
              className="text-[#323BD9] hover:text-[#0D16B0] font-semibold text-sm"
            >
              Descargar la app
            </Link>
          </ul>
        </div>
      </nav>
    </header>
  );
};

const Dropdown = () => {
  const { categories } = useCategoriesContext();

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
              Articulos
              <div className="ml-auto pl-[24px] group-data-[highlighted]:text-white">
                <ArrowRightDropdown />
              </div>
            </DropdownMenu.SubTrigger>
            <DropdownMenu.Portal>
              <DropdownMenu.SubContent className="min-w-[280px] max-h-screen bg-white rounded-[0px_0px_12px_12px] overflow-x-hidden overflow-y-scroll shadow-[0px_10px_38px_-10px_rgba(22,_23,_24,_0.35),_0px_10px_20px_-15px_rgba(22,_23,_24,_0.2)] will-change-[opacity,transform] data-[side=top]:animate-slideDownAndFade data-[side=right]:animate-slideLeftAndFade data-[side=bottom]:animate-slideUpAndFade data-[side=left]:animate-slideRightAndFade">
                {categories &&
                categories.map((category, index) => {
                  const subCategory = sliceCategory(category.indexable_filter);
                  if (subCategory[0] === "Items" && subCategory[1]) {
                    const url = categoryToURL(category.indexable_filter);
                    return (
                      <DropdownMenu.Item
                        key={index}
                        className="text-sm leading-none text-[#2D2D2D] flex items-center h-[46px] px-[5px] bg-[#F1F1F1] relative pl-[25px] select-none outline-none data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#323BD9]"
                      >
                        <Link
                          className="flex items-center w-full h-full"
                          href={`/search?category=${url}`}
                        >
                          {category.translations.name}
                        </Link>
                      </DropdownMenu.Item>
                    );
                  }
                  return null;
                })}
              </DropdownMenu.SubContent>
            </DropdownMenu.Portal>
          </DropdownMenu.Sub>
          <DropdownMenu.Sub>
            <DropdownMenu.SubTrigger className="text-sm leading-none text-[#2D2D2D] flex items-center py-4 relative font-bold px-5 select-none outline-none data-[state=open]:bg-[#F1F1F1] data-[state=open]:text-[#2D2D2D] data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#2D2D2D] data-[highlighted]:data-[state=open]:[#F1F1F1] data-[highlighted]:data-[state=open]:text-[#2D2D2D]">
              Talentos y Servicios
              <div className="ml-auto pl-[24px] group-data-[highlighted]:text-white">
                <ArrowRightDropdown />
              </div>
            </DropdownMenu.SubTrigger>
            <DropdownMenu.Portal>
              <DropdownMenu.SubContent className="min-w-[280px] max-h-screen bg-white rounded-[0px_0px_12px_12px] overflow-x-hidden overflow-y-scroll shadow-[0px_10px_38px_-10px_rgba(22,_23,_24,_0.35),_0px_10px_20px_-15px_rgba(22,_23,_24,_0.2)] will-change-[opacity,transform] data-[side=top]:animate-slideDownAndFade data-[side=right]:animate-slideLeftAndFade data-[side=bottom]:animate-slideUpAndFade data-[side=left]:animate-slideRightAndFade">
                {categories &&
                categories.map((category, index) => {
                  const subCategory = sliceCategory(category.indexable_filter);
                  if (subCategory[0] === "Services and Talents" && subCategory[1]) {
                    const url = categoryToURL(category.indexable_filter);
                    return (
                      <DropdownMenu.Item
                        key={index}
                        className="text-sm leading-none text-[#2D2D2D] flex items-center h-[46px] px-[5px] bg-[#F1F1F1] relative pl-[25px] select-none outline-none data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#323BD9]"
                      >
                        <Link
                          className="flex items-center w-full h-full"
                          href={`/search?category=${url}`}
                        >
                          {category.translations.name}
                        </Link>
                      </DropdownMenu.Item>
                    );
                  }
                  return null;
                })}
              </DropdownMenu.SubContent>
            </DropdownMenu.Portal>
          </DropdownMenu.Sub>
          <DropdownMenu.Sub>
            <DropdownMenu.SubTrigger className="text-sm leading-none text-[#2D2D2D] flex items-center py-4 relative font-bold px-5 select-none outline-none data-[state=open]:bg-[#F1F1F1] data-[state=open]:text-[#2D2D2D] data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#2D2D2D] data-[highlighted]:data-[state=open]:[#F1F1F1] data-[highlighted]:data-[state=open]:text-[#2D2D2D]">
              Bienes Raíces
              <div className="ml-auto pl-[24px] group-data-[highlighted]:text-white">
                <ArrowRightDropdown />
              </div>
            </DropdownMenu.SubTrigger>
            <DropdownMenu.Portal>
              <DropdownMenu.SubContent className="min-w-[280px] overflow-x-hidden overflow-y-scroll bg-white rounded-[0px_0px_12px_12px] shadow-[0px_10px_38px_-10px_rgba(22,_23,_24,_0.35),_0px_10px_20px_-15px_rgba(22,_23,_24,_0.2)] will-change-[opacity,transform] data-[side=top]:animate-slideDownAndFade data-[side=right]:animate-slideLeftAndFade data-[side=bottom]:animate-slideUpAndFade data-[side=left]:animate-slideRightAndFade">
                {categories &&
                categories.map((category, index) => {
                  const subCategory = sliceCategory(category.indexable_filter);
                  if (subCategory[0] === "Real Estate" && subCategory[1]) {
                    const url = categoryToURL(category.indexable_filter);
                    return (
                      <DropdownMenu.Item
                        key={index}
                        className="text-sm leading-none text-[#2D2D2D] flex items-center h-[46px] px-[5px] bg-[#F1F1F1] relative pl-[25px] select-none outline-none data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#323BD9]"
                      >
                        <Link
                          className="flex items-center w-full h-full"
                          href={`/search?category=${url}`}
                        >
                          {category.translations.name}
                        </Link>
                      </DropdownMenu.Item>
                    );
                  }
                  return null;
                })}
              </DropdownMenu.SubContent>
            </DropdownMenu.Portal>
          </DropdownMenu.Sub>
          <DropdownMenu.Sub></DropdownMenu.Sub>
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
    if (q) {
      setSearch(q);
    }
  }, []);

  const handleOnSubmit = (e) => {
    e.preventDefault();
    router.push(`/search?q=${encodeURIComponent(e.target.search.value)}&page=1`);
  };

  return (
    <form className="md:max-w-xl xl:max-w-2xl w-full px-4 flex-1" onSubmit={handleOnSubmit}>
      <div className="relative flex items-center text-sm lg:text-base w-full h-[40px] lg:h-[50px] rounded-full border border-[#D9D9D9] focus-within:border-[#323BD9] bg-white overflow-hidden">
        <div className="grid place-items-center h-full pl-4 lg:pl-5 text-gray-300">
          <Search />
        </div>
        <input
          maxLength="120"
          autoCapitalize="off"
          autoCorrect="off"
          autoComplete="off"
          className="h-full w-full outline-none focus:ring-0 border-none placeholder:text-[#666666] text-[#111111] pr-2"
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

const NotificationsMenu = ({ accessToken }) => {
  const [notifications, setNotifications] = useState([]);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [unreadQuantity, setUnreadQuantity] = useState(0);
  const toggleNotifications = () => setIsNotificationsOpen(!isNotificationsOpen);

  useEffect(() => {
    getUserNotifications(accessToken).then((res) => setNotifications(res.results));
  }, []);

  useEffect(() => {
    if (notifications) {
      const count = notifications.filter((n) => !n.is_read).length;
      setUnreadQuantity(count);
    }
  }, [notifications]);

  function getTimeElapsed (obj) {
    const now = new Date();
    const created = new Date(obj.creation);
    const elapsed = (now.getTime() - created.getTime()) / (1000 * 60);

    if (elapsed < 1) {
      return "Hace menos de un minuto";
    } else if (elapsed < 60) {
      const roundedElapsed = Math.round(elapsed);
      return `Hace ${roundedElapsed} ${roundedElapsed > 1 ? "minutos" : "minuto"}`;
    } else if (elapsed < 1440) {
      const roundedElapsed = Math.round(elapsed / 60);
      return `Hace ${roundedElapsed} ${roundedElapsed > 1 ? "horas" : "hora"}`;
    } else if (elapsed < 10080) {
      const roundedElapsed = Math.round(elapsed / 1440);
      return `Hace ${roundedElapsed} ${roundedElapsed > 1 ? "días" : "día"}`;
    } else if (elapsed < 43800) {
      const roundedElapsed = Math.round(elapsed / 10080);
      return `Hace ${roundedElapsed} ${roundedElapsed > 1 ? "semanas" : "semana"}`;
    } else {
      const roundedElapsed = Math.round(elapsed / 43800);
      return `Hace ${roundedElapsed} ${roundedElapsed > 1 ? "meses" : "mes"}`;
    }
  }

  const markNotificationAsRead = (id) => readNotification({ notificationId: id, accessToken });

  return (
    <DropdownMenu.Root className="font-sans" open={isNotificationsOpen}>
      <DropdownMenu.Trigger asChild onClick={toggleNotifications}>
        <button
          className="relative inline-flex w-fit items-center group justify-center outline-none gap-2 font-semibold text-[#111111] hover:text-[#333333]"
          aria-label="Notifications"
        >
          <Notifications className="w-6 h-6" />
          {unreadQuantity > 0 && (
            <div className="absolute left-3 bottom-3 border border-white group-hover:bg-[#ed6868] bg-[#EB5757] flex items-center justify-center min-w-[20px] min-h-[20px] rounded-full">
              <span className="text-[10px] font-bold leading-none text-[#FFFFFF]">
                {unreadQuantity}
              </span>
            </div>
          )}
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          onPointerDownOutside={toggleNotifications}
          onEscapeKeyDown={toggleNotifications}
          className="bg-white w-full overflow-y-scroll max-h-[450px] overflow-x-hidden rounded-[12px] shadow-[0px_10px_38px_-10px_rgba(22,_23,_24,_0.35),_0px_10px_20px_-15px_rgba(22,_23,_24,_0.2)] will-change-[opacity,transform] data-[side=top]:animate-slideDownAndFade data-[side=right]:animate-slideLeftAndFade data-[side=bottom]:animate-slideUpAndFade data-[side=left]:animate-slideRightAndFade z-[2500]"
          sideOffset={10}
        >
          {!notifications
            ? (
              <DropdownMenu.Item
                className={"text-sm w-full text-[#2D2D2D] bg-white flex items-center relative outline-none"}
              >
                <div className="w-full h-full py-4 px-5 min-w-[390px] min-h-[125px] grid place-content-center">
                  <span>No hay notificaciones.</span>
                </div>
              </DropdownMenu.Item>
            )
            : (notifications.map((notification, index) => {
              return (
                <div key={index}>
                  <DropdownMenu.Item className="max-w-[100vw]">
                    <Link
                      onClick={() => {
                        markNotificationAsRead(notification.id);
                        toggleNotifications();
                      }}
                      href="/my-profile/rentals"
                      className="flex py-4 px-5 w-full h-full"
                    >
                      {!notification.is_read && (
                        <div className="bg-[#EB5757] rounded-full w-2 h-2 mr-4 mt-1 shrink-0" />
                      )}
                      <div className="flex flex-col h-full w-full">
                        <span className="text-sm font-bold leading-none max-w-[350px] line-clamp-1 break-all">
                          {notification.title}
                        </span>
                        <span className="text-sm max-w-[350px] line-clamp-2 break-all mt-1">
                          {notification.message}
                        </span>
                        <div className="inline-flex items-center gap-3 mt-3 w-full h-full">
                          <Image
                            className="rounded-full aspect-square object-cover"
                            src={notification.trigger.images.thumb || AvatarFallback}
                            alt={notification.trigger.user.first_name}
                            height={24}
                            width={24}
                          />
                          <span className="text-[#111111] text-sm">
                            {notification.trigger.user.first_name}
                          </span>
                          <span className="text-[#BBBBBB] text-sm">
                            {getTimeElapsed(notification)}
                          </span>
                        </div>
                      </div>
                    </Link>
                  </DropdownMenu.Item>
                  <DropdownMenu.Separator className="w-full h-[1px] bg-[#F1F1F1]" />
                </div>
              );
            }))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
};

export default Navbar;
