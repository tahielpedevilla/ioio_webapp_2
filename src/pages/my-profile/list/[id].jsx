/* eslint-disable camelcase */
import ItemCard from "@/components/ItemCard";
import DefaultList from "@/components/icons/DefaultList";
import { EmptyItems } from "@/components/icons/EmptyItems";
import Gift from "@/components/icons/Gift";
import Star from "@/components/icons/Star";
import { deleteBasket, deleteBasketItem, getBasket, getUserData } from "@/services/myProfile";
import { currencyToSpanish } from "@/utils/transformPrice";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { withPageAuthRequired } from "@auth0/nextjs-auth0/client";
import { Modal } from "@/components/Modal";

const List = () => {
  const [accessToken, setAccessToken] = useState("");
  const [userData, setUserData] = useState({});
  const [basketData, setBasketData] = useState({});
  const [deleteItems, setDeleteItems] = useState(false);
  const [showDeleteListModal, setShowDeleteListModal] = useState(false);

  const router = useRouter();

  const { id } = router.query;

  const toggleModal = () => {
    setShowDeleteListModal(!showDeleteListModal);
  };

  useEffect(() => {
    getUserData().then((result) => {
      setAccessToken(result.accessToken);
      setUserData(result.userData);
    });
  }, []);

  useEffect(() => {
    if (accessToken) {
      getBasket({ id, userUuid: userData.uuid, accessToken }).then((result) => {
        if (result?.detail === "No encontrado.") { return router.push("/my-profile"); }
        setBasketData(result);
      });
    }
  }, [accessToken]);

  const onDeleteItem = (itemId) => {
    deleteBasketItem({ id, accessToken, body: { items_remove: itemId } }).then(() => {
      const index = basketData.items.findIndex(i => i.id === itemId);

      if (index !== -1) {
        basketData.items.splice(index, 1);
      }
      setDeleteItems(false);
    });
  };

  const handleOnDeleteList = () => {
    deleteBasket({ id, accessToken }).then(router.push("/my-profile"));
  };

  if (!basketData.id) return;

  return (
    <main className="bg-[#FBFBFB] py-16">
      <div className="xl:container px-6 mx-auto">
        <div className="flex gap-4 h-full">
          {basketData.kind === "WISH_LIST"
            ? (
              <Gift
                className="w-[33px] h-[33px] lg:w-[60px] lg:h-[60px]"
              />
            )
            : basketData.kind === "FAVORITES"
              ? (
                <Star
                  className="w-[33px] h-[33px] lg:w-[60px] lg:h-[60px]"
                />
              )
              : (
                <DefaultList
                  className="w-[33px] h-[33px] lg:w-[60px] lg:h-[60px]"
                />
              )}
          <div className="flex flex-col">
            <h1 className="text-2xl lg:text-[32px] leading-tight text-black font-bold">{basketData.name}</h1>
            <span className="text-sm lg:text-xl">
              {basketData.items.length !== 0 ? basketData.items.length + " items" : "Lista vacía"}
            </span>
            <div className="flex gap-6">
              <button
                onClick={toggleModal}
                className="font-semibold text-[#323BD9] hover:text-[#0D16B0] lg:mt-1"
              >
                Eliminar lista
              </button>
              {basketData.items.length !== 0 && (
                <button
                  onClick={() => {
                    setDeleteItems(!deleteItems);
                  }}
                  className="font-semibold text-[#323BD9] hover:text-[#0D16B0] lg:mt-1"
                >
                  {deleteItems ? "Cancelar" : "Eliminar items"}
                </button>
              )}
            </div>
          </div>
        </div>
        {basketData.items.length !== 0
          ? (
            <div className="grid grid-cols-[repeat(auto-fill,_minmax(160px,1fr))] lg:grid-cols-[repeat(auto-fill,_minmax(250px,1fr))] justify-center gap-x-4 gap-y-6 mt-6">
              {basketData.items.map((item) => {
                const completePrice = `$${item.price}/${item.frame.toLowerCase()} (${item.currency})`;
                return (
                  <div className="flex" key={item.id}>
                    <ItemCard
                      href={`/item/${item.uuid}`}
                      title={item.name}
                      image={item.image}
                      price={currencyToSpanish(completePrice)}
                      seller={item.brand}
                    />
                    {deleteItems && (
                      <div className="relative">
                        <button
                          onClick={() => {
                            onDeleteItem(item.id);
                          }}
                          className="absolute top-[9px] right-[9px] z-40 flex items-center justify-center bg-black/50 rounded-full h-[34px] w-[34px]"
                        >
                          <svg
                            width="15"
                            height="14"
                            viewBox="0 0 15 14"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M13.7997 0.710703C13.4097 0.320703 12.7797 0.320703 12.3897 0.710703L7.49973 5.5907L2.60973 0.700703C2.21973 0.310703 1.58973 0.310703 1.19973 0.700703C0.809727 1.0907 0.809727 1.7207 1.19973 2.1107L6.08973 7.0007L1.19973 11.8907C0.809727 12.2807 0.809727 12.9107 1.19973 13.3007C1.58973 13.6907 2.21973 13.6907 2.60973 13.3007L7.49973 8.4107L12.3897 13.3007C12.7797 13.6907 13.4097 13.6907 13.7997 13.3007C14.1897 12.9107 14.1897 12.2807 13.7997 11.8907L8.90973 7.0007L13.7997 2.1107C14.1797 1.7307 14.1797 1.0907 13.7997 0.710703Z"
                              fill="white"
                            />
                          </svg>
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )
          : (
            <div className="bg-white flex flex-col justify-center items-center p-5 min-h-[160px] w-full rounded-xl shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] m-1 mt-6">
              <EmptyItems />
              <span className="text-black font-normal text-lg mt-5">Aún no tienes items</span>
            </div>
          )}
        {showDeleteListModal && (
          <Modal toggleModal={toggleModal}>
            <div className="flex lg:min-w-[480px] w-full flex-col pt-10 pb-6 px-10 justify-center items-center">
              <p className="text-lg lg:text-2xl">¿Deseas eliminar esta lista?</p>
              <div className="flex flex-col lg:justify-evenly lg:flex-row-reverse mt-6 lg:mt-8 w-full">
                <button
                  type="submit"
                  onClick={handleOnDeleteList}
                  className="relative h-[40px] px-14 rounded-full font-semibold
             bg-[#323BD9] hover:bg-[#0D16B0] text-white"
                >
                  Sí, eliminar
                </button>
                <button
                  onClick={toggleModal}
                  className="bg-white mt-4 lg:mt-0 items-center px-3 justify-center font-semibold text-base text-[#323BD9] hover:text-[#0D16B0]"
                  aria-label="Close"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </Modal>
        )}
      </div>
    </main>
  );
};

export default withPageAuthRequired(List);
