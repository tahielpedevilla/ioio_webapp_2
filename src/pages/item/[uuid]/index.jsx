import ItemCard from "@/components/ItemCard";
import { ModalFull } from "@/components/Modal";
import StarRating from "@/components/StarRating";
import EmptyResults from "@/components/icons/EmptyResults";
import Location from "@/components/icons/Location";
import { useUserDataContext } from "@/context/userData";
import { addItemToBasket, getItemByUuid } from "@/services/items";
import { createBasket, getUserBaskets } from "@/services/myProfile";
import { currencyToSpanish } from "@/utils/transformPrice";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useMemo, useState } from "react";

const Item = () => {
  const [item, setItem] = useState(undefined);
  const [showAddItemDropdown, setShowAddItemDropdown] = useState(false);

  const router = useRouter();
  const { uuid } = router.query;

  const { accessToken, userData } = useUserDataContext(); ;

  const toggleAddItemDropdown = () => setShowAddItemDropdown(!showAddItemDropdown);

  useEffect(() => {
    if (accessToken) {
      getItemByUuid(uuid, accessToken)
        .then((response) => response.json())
        .then((json) => {
          if (!json.uuid) { return router.push("/"); };
          setItem(json);
        })
        .catch(() => {});
    }
  }, [accessToken]);

  if (!item) return;

  const completePrice = `$${item.price}/${item.frame.toLowerCase()} (${item.currency})`;
  const redeablePrice = currencyToSpanish(completePrice);

  console.log(item);
  return (<>
    <Head>
      <title>{item.name || "ioio"}</title>
      <meta
        name="description"
        content="Genera ingresos extras poniendo en renta tus artículos. Renta fácil, seguro y rápido."
      />
    </Head>
    <div className="flex flex-col md:felx-row bg-[#F5F5F5]">
      <div className="w-full aspect-square overflow-hidden">
        <Image
          className=" object-contain"
          src={item.image}
          alt={`image de ${item.name}`}
          width={1024}
          height={1024}
          priority></Image>
      </div>
      <div className="flex flex-col px-4 mx-auto w-full  mt-4">
        <div className="flex flex-row gap-3 items-center">
          <Image className="rounded-full object-cover aspect-square" src={item.owner.images.small} alt={`avatar ${item.owner.user.first_name}`} width={35} height={35}></Image>
          <span className="text-base">{item.owner.user.first_name}</span>
        </div>
        <span>{redeablePrice}</span>
        <span>{item.name}</span>
        <Link href={`/item/${uuid}/reviews`} className="flex flex-row items-center">
          <StarRating rating={item.reviews.average}/>
          <span>{item.reviews.count + " reseñas"}</span>
        </Link>
        <div className="flex item-center">
          <Location />
          <span className="line-clamp-1 break-all">{item.location}</span>
        </div>
        <p>{item.description}</p>
        <Link
          href="#"
          className="flex items-center justify-center text-white bg-[#323BD9] hover:bg-[#0D16B0] w-full py-[9px] mt-6 max-w-[400px] lg:max-w-[500px] rounded-full font-semibold"
        >
              Rentar
        </Link>
        <AddListDropdown
          accessToken={accessToken}
          toggleAddItemDropdown={toggleAddItemDropdown}
          showAddItemDropdown={showAddItemDropdown}
          userData={userData}
          itemId={item.id}
          userId={userData.id}/>
        <span className="text-lg font-bold mb-6 mt-10">Quizás te pueda interesar...</span>
        {item.related.results.length !== 0
          ? <div className="grid grid-cols-[repeat(auto-fill,_minmax(160px,1fr))] lg:grid-cols-[repeat(auto-fill,_minmax(250px,1fr))] justify-center gap-x-4 gap-y-6">
            {item.related.results.map((item, index) => {
              const completePrice = `$${item.price}/${item.frame.toLowerCase()} (${item.currency})`;
              return (
                <ItemCard
                  href={`/item/${item.uuid}`}
                  title={item.name}
                  image={item.image}
                  key={index}
                  price={currencyToSpanish(completePrice)}
                  seller={item.brand}
                />
              );
            })}
          </div>
          : <div className="w-full flex flex-col justify-center items-center px-6 py-6 md:py-20">
            <EmptyResults/>
          </div>
        }
      </div>
    </div>
  </>
  );
};

const AddListDropdown = ({ toggleAddItemDropdown, showAddItemDropdown, accessToken, userData, itemId, userId }) => {
  const [baskets, setBaskets] = useState(undefined);
  const [open, setOpen] = useState(false);

  const handleOnSubmit = (e) => {
    e.preventDefault();
    if (!e.target.name.value) return;

    const body = {
      owner_id: userId,
      name: e.target.name.value,
      public: false,
      kind: "CUSTOM"
    };

    createBasket({ body, accessToken })
      .then((response) => response.json())
      .then((response) => {
        baskets.unshift(response);
      })
      .then(() => {
        toggleAddItemDropdown();
        setOpen(false);
      })
      .catch(() => {});
  };

  const toggleModal = () => setOpen(!open);

  useMemo(() => {
    getUserBaskets(userData.uuid, accessToken)
      .then(result => setBaskets(result))
      .catch(() => {});
  }, []);

  const handleOnAddItem = (basketId) => {
    addItemToBasket(basketId, itemId, accessToken)
      .then(res => console.log(res))
      .catch((err) => { console.log(err); });
  };

  if (!baskets) return;

  return (
    <>
      <DropdownMenu.Root className="font-sans" open={showAddItemDropdown}>
        <DropdownMenu.Trigger asChild onClick={toggleAddItemDropdown}>
          <button className="text-[#323BD9] mt-6" onClick={toggleAddItemDropdown}>Agregar a lista</button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Portal>
          <DropdownMenu.Content onPointerDownOutside={toggleAddItemDropdown} onEscapeKeyDown={toggleAddItemDropdown} className="bg-white w-full overflow-hidden rounded-[12px] shadow-[0px_10px_38px_-10px_rgba(22,_23,_24,_0.35),_0px_10px_20px_-15px_rgba(22,_23,_24,_0.2)] will-change-[opacity,transform] data-[side=top]:animate-slideDownAndFade data-[side=right]:animate-slideLeftAndFade data-[side=bottom]:animate-slideUpAndFade data-[side=left]:animate-slideRightAndFade" sideOffset={6}>
            <DropdownMenu.Item className={"text-sm w-full p-3 leading-none text-[#2D2D2D] flex items-center relative font-normal select-none outline-none data-[state=open]:bg-[#ffffff] hover:bg-[#F1F1F1] bg-[#ffffff] data-[state=open]:text-[#2D2D2D] data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#2D2D2D] data-[highlighted]:data-[state=open]:[#F1F1F1] data-[highlighted]:data-[state=open]:text-[#2D2D2D]"}>
              <button onClick={() => {
                toggleModal();
                toggleAddItemDropdown();
              }}>Crear nueva lista</button>
            </DropdownMenu.Item>
            <DropdownMenu.Separator className="w-full h-[1px] bg-[#F1F1F1]" />
            {baskets.map((basket, index) => {
              return (
                <div key={index}>
                  <DropdownMenu.Item className={"text-sm w-full p-3 leading-none text-[#2D2D2D] flex items-center relative font-normal select-none outline-none data-[state=open]:bg-[#ffffff] hover:bg-[#F1F1F1] bg-[#ffffff] data-[state=open]:text-[#2D2D2D] data-[disabled]:pointer-events-none data-[highlighted]:[#F1F1F1] data-[highlighted]:text-[#2D2D2D] data-[highlighted]:data-[state=open]:[#F1F1F1] data-[highlighted]:data-[state=open]:text-[#2D2D2D]"}>
                    <button key={index} onClick={() => handleOnAddItem(basket.id)}>{basket.name}</button>
                  </DropdownMenu.Item>
                  <DropdownMenu.Separator className="w-full h-[1px] bg-[#F1F1F1]" />
                </div>
              );
            })}
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
      {open && (
        <ModalFull toggleModal={toggleModal}>
          <form
            className="flex md:min-w-[500px] w-full flex-col py-6 px-10 justify-center"
            onSubmit={handleOnSubmit}
          >
            <span className="text-black font-bold text-2xl">Nueva lista</span>
            <label className="flex flex-col w-full mt-7">
              Nombre de lista
              <input
                type="text"
                name="name"
                id="name"
                className="p-5 mt-1 border border-[#BBBBBB] rounded"
                placeholder="Nombre de lista"
              />
            </label>
            <div className="flex flex-col mt-8 gap-2">
              <button
                type="submit"
                className="relative h-[40px] px-14 rounded-full font-semibold bg-[#323BD9] hover:bg-[#0D16B0] text-white"
              >
              Crear lista
              </button>
              <button
                onClick={toggleModal}
                className="bg-white items-center p-3 justify-center font-semibold text-base text-[#323BD9] hover:text-[#0D16B0]"
              >
              Cancelar
              </button>
            </div>
          </form>
        </ModalFull>
      )}
    </>
  );
};

export default Item;
