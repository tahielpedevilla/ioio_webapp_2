import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  createBasket,
  getUserBaskets,
  getUserData,
  getUserItems,
  getUserReviews
} from "@/services/myProfile";
import { withPageAuthRequired } from "@auth0/nextjs-auth0/client";
import PlusCircle from "@/components/icons/PlusCircle";
import ItemCard from "@/components/ItemCard";
import ListCard from "@/components/ListCard";
import ReviewCard from "@/components/ReviewCard";
import AvatarFallback from "../../../public/avatar-fallback.png";
import EmptyList from "@/components/icons/EmptyList";
import { EmptyItems } from "@/components/icons/EmptyItems";
import EmptyReviews from "@/components/icons/EmptyReviews";
import { currencyToSpanish } from "@/utils/transformPrice";
import { ModalFull } from "@/components/Modal";

const MyProfile = () => {
  const [reviews, setReviews] = useState([]);
  const [items, setItems] = useState([]);
  const [userData, setUserData] = useState({});
  const [userBaskets, setUserBaskets] = useState([]);
  const [accessToken, setAccessToken] = useState("");

  const updateWithNewBasket = (basket) => setUserBaskets([basket]);

  useEffect(() => {
    getUserData().then((result) => {
      setUserData(result.userData);
      setAccessToken(result.accessToken);
    });
  }, []);

  useEffect(() => {
    if (userData.id) {
      getUserItems(userData.uuid).then((result) => setItems(result));
      getUserReviews(userData.uuid).then((result) => setReviews(result));
      getUserBaskets(userData.uuid, accessToken).then((result) => setUserBaskets(result));
    }
  }, [userData]);

  if (!userData.uuid) return;

  return (
    <>
      <Head>
        <title>ioio | Mi Perfil</title>
      </Head>
      <main className="bg-[#FBFBFB] py-16">
        <div className="xl:container px-6 mx-auto custom-scrollbar">
          <div className="flex flex-col lg:flex-row lg:gap-12">
            <div className="flex items-center justify-center h-full gap-3 w-fit">
              <Image
                className="rounded-full overflow-hidden w-[70px] lg:w-[100px] h-[70px] lg:h-[100px]"
                src={userData.image || AvatarFallback}
                alt={"avatar " + userData.user.first_name}
                height={100}
                width={100}
              />
              <div className="flex flex-col">
                {userData.user.first_name && (
                  <span className="font-bold text-[#000000] text-lg lg:text-2xl">
                    {userData.user.first_name + " " + userData.user.last_name}{" "}
                  </span>
                )}
                {userData.location && (
                  <span className="text-[#000000] text-sm lg:mt-1">{userData.location}</span>
                )}
                <Link
                  href="/my-profile/edit"
                  className="font-semibold text-[#323BD9] hover:text-[#0D16B0] lg:mt-1"
                >
                  Editar perfil
                </Link>
              </div>
            </div>
            {userData.subscriptions.length === 0 && <BannerMas />}
          </div>
          <MyLists
            baskets={userBaskets}
            userId={userData.id}
            accessToken={accessToken}
            updateWithNewBasket={updateWithNewBasket}
          />
          <MyItems items={items} suscribed={userData.subscriptions} />
          <Reviews reviews={reviews} />
        </div>
      </main>
    </>
  );
};

const BannerMas = () => {
  return (
    <div className="flex items-center justify-center gap-[18px] lg:gap-6 max-w-[560px] w-fit bg-[#7A37E6] rounded-3xl px-4 py-5 mt-6 lg:py-7 lg:px-8 lg:mt-0 shadow-[0px_0px_10px_rgba(0,_0,_0,_0.25)]">
      <svg
        width="59"
        height="23"
        viewBox="0 0 59 23"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M19.5219 6.28594C21.3406 6.28594 22.7281 6.75 23.6844 7.67813C24.65 8.60625 25.1328 10.0922 25.1328 12.1359V22.5H19.6344V13.8375C19.6344 12.6281 19.4703 11.7891 19.1422 11.3203C18.8234 10.8422 18.3453 10.6031 17.7078 10.6031C16.8172 10.6031 16.1984 10.9922 15.8516 11.7703C15.5141 12.5484 15.3453 13.65 15.3453 15.075V22.5H9.83281V13.8375C9.83281 13.0688 9.7625 12.45 9.62187 11.9813C9.49062 11.5031 9.28906 11.1563 9.01719 10.9406C8.74531 10.7156 8.40312 10.6031 7.99062 10.6031C7.3625 10.6031 6.87031 10.7953 6.51406 11.1797C6.16719 11.5547 5.92344 12.1078 5.78281 12.8391C5.64219 13.5703 5.57187 14.4656 5.57187 15.525V22.5H0.0734367V6.56719H4.22187L5.02344 8.53594H5.17812C5.45937 8.10469 5.82031 7.72031 6.26094 7.38281C6.71094 7.04531 7.24062 6.77813 7.85 6.58125C8.46875 6.38438 9.17187 6.28594 9.95937 6.28594C11.1312 6.28594 12.0969 6.48281 12.8562 6.87656C13.6156 7.27031 14.2344 7.81406 14.7125 8.50781H14.8812C15.3875 7.79531 16.0391 7.24688 16.8359 6.8625C17.6328 6.47813 18.5281 6.28594 19.5219 6.28594ZM36.65 6.28594C38.6656 6.28594 40.2406 6.7875 41.375 7.79063C42.5094 8.78438 43.0766 10.2047 43.0766 12.0516V22.5H39.2656L38.2109 20.3906H38.0984C37.6484 20.9531 37.1844 21.4125 36.7062 21.7688C36.2375 22.1156 35.6984 22.3688 35.0891 22.5281C34.4797 22.6969 33.7344 22.7812 32.8531 22.7812C31.9344 22.7812 31.1094 22.5937 30.3781 22.2188C29.6469 21.8438 29.0703 21.2766 28.6484 20.5172C28.2266 19.7578 28.0156 18.7969 28.0156 17.6344C28.0156 15.9281 28.6062 14.6625 29.7875 13.8375C30.9687 13.0125 32.6797 12.5484 34.9203 12.4453L37.5781 12.3609V12.1359C37.5781 11.4234 37.4 10.9172 37.0437 10.6172C36.6969 10.3172 36.2281 10.1672 35.6375 10.1672C35.0094 10.1672 34.3062 10.2797 33.5281 10.5047C32.7594 10.7203 31.9859 11.0016 31.2078 11.3484L29.6187 7.72031C30.5375 7.25156 31.5781 6.89531 32.7406 6.65156C33.9031 6.40781 35.2062 6.28594 36.65 6.28594ZM37.6062 15.3844L36.3406 15.4406C35.3281 15.4781 34.6156 15.6563 34.2031 15.975C33.8 16.2844 33.5984 16.7297 33.5984 17.3109C33.5984 17.8547 33.7437 18.2578 34.0344 18.5203C34.325 18.7734 34.7094 18.9 35.1875 18.9C35.8531 18.9 36.4203 18.6891 36.8891 18.2672C37.3672 17.8453 37.6062 17.2969 37.6062 16.6219V15.3844ZM42.8094 0.435938V0.731251C42.4719 1.00313 42.0406 1.33594 41.5156 1.72969C40.9906 2.11406 40.4328 2.51719 39.8422 2.93906C39.2609 3.35156 38.6937 3.74531 38.1406 4.12031C37.5969 4.49531 37.1281 4.80469 36.7344 5.04844H33.0781V4.64063C33.4062 4.28438 33.8 3.8625 34.2594 3.375C34.7187 2.87813 35.1781 2.37188 35.6375 1.85625C36.0969 1.34063 36.4812 0.867188 36.7906 0.435938H42.8094ZM58.6578 17.6063C58.6578 18.6188 58.4328 19.5141 57.9828 20.2922C57.5328 21.0703 56.8109 21.6797 55.8172 22.1203C54.8328 22.5609 53.5344 22.7812 51.9219 22.7812C50.7875 22.7812 49.7703 22.7203 48.8703 22.5984C47.9797 22.4766 47.075 22.2422 46.1563 21.8953V17.4938C47.1594 17.9531 48.1813 18.2859 49.2219 18.4922C50.2625 18.6891 51.0828 18.7875 51.6828 18.7875C52.3016 18.7875 52.7516 18.7219 53.0328 18.5906C53.3234 18.45 53.4688 18.2438 53.4688 17.9719C53.4688 17.7375 53.3703 17.5406 53.1734 17.3813C52.9859 17.2125 52.6438 17.0203 52.1469 16.8047C51.6594 16.5891 50.9703 16.2984 50.0797 15.9328C49.1984 15.5672 48.4625 15.1688 47.8719 14.7375C47.2906 14.3063 46.8547 13.7906 46.5641 13.1906C46.2734 12.5906 46.1281 11.8547 46.1281 10.9828C46.1281 9.42656 46.7281 8.25469 47.9281 7.46719C49.1281 6.67969 50.7172 6.28594 52.6953 6.28594C53.7453 6.28594 54.7344 6.40313 55.6625 6.6375C56.5906 6.8625 57.5516 7.19531 58.5453 7.63594L57.0406 11.1797C56.2531 10.8234 55.4563 10.5375 54.65 10.3219C53.8438 10.1063 53.2016 9.99844 52.7234 9.99844C52.2922 9.99844 51.9594 10.0547 51.725 10.1672C51.4906 10.2797 51.3734 10.4438 51.3734 10.6594C51.3734 10.8563 51.4531 11.0297 51.6125 11.1797C51.7813 11.3297 52.0953 11.5031 52.5547 11.7C53.0141 11.8969 53.6844 12.1734 54.5656 12.5297C55.4938 12.9047 56.2578 13.3078 56.8578 13.7391C57.4672 14.1609 57.9172 14.6766 58.2078 15.2859C58.5078 15.8953 58.6578 16.6688 58.6578 17.6063Z"
          fill="white"
        />
      </svg>
      <div className="flex flex-col gap-4">
        <span className="font-bold text-white">
          ¡Empieza a publicar ya, renta y vende sin comisión!
        </span>
        <Link
          href="/subscribe"
          className="text-[#7A37E6] font-semibold py-2 px-8 bg-white hover:bg-white/95 rounded-full flex justify-center items-center w-fit"
        >
          Suscribirme
        </Link>
      </div>
    </div>
  );
};

const MyLists = ({ baskets, userId, accessToken, updateWithNewBasket }) => {
  const [open, setOpen] = useState(false);

  const handleOnSubmit = (e) => {
    e.preventDefault();
    if (!e.target.name.value) return;

    const body = {
      /* eslint-disable camelcase */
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
      .then(() => setOpen(false));
  };

  const toggleModal = () => setOpen(!open);

  return (
    <div className="flex flex-col gap-4 mt-6">
      <h2 className="font-bold text-lg">Mis listas</h2>
      <button onClick={toggleModal} className="flex gap-3 text-[#323BD9] hover:text-[#0D16B0]">
        <PlusCircle />
        <span className="font-semibold">Agregar una nueva lista</span>
      </button>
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
      <div className="flex snap-proximity snap-x scroll-pl-4 space-x-4 lg:scroll-pl-5 lg:space-x-5 overflow-x-auto py-6 px-1">
        {baskets.length !== 0
          ? (
            baskets.map((basket, index) => (
              <ListCard
                href={`/my-profile/list/${basket.id}`}
                key={index}
                name={basket.name}
                items={basket?.items.length}
                kind={basket.kind}
                image={basket.image}
              />
            ))
          )
          : (
            <div className="bg-white flex flex-col justify-center items-center p-5 min-h-[160px] w-full rounded-xl shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] mx-1 ">
              <EmptyList />
              <span className="text-black font-normal text-lg mt-5">Aún no tienes listas</span>
            </div>
          )}
      </div>
    </div>
  );
};

const MyItems = ({ items, suscribed }) => {
  return (
    <div className="flex flex-col gap-4 mt-6">
      <h2 className="font-bold text-lg">Mis Items</h2>
      {suscribed.length === 0
        ? (
          <Link href="/subscribe" className="bg-[#ffffff] flex items-center w-fit justify-center lg:px-10 px-4 py-5 lg:py-8 shadow-[0px_0px_10px_rgba(0,_0,_0,_0.25)] rounded-3xl">
            <Image src="/isotipo.svg" width={55} height={41} />
            <span className="leading-[21px] ml-6 font-semibold text-[#666666] text-lg">
              <b>¡Suscríbete</b> ahora y comienza a publicar!
            </span>
          </Link>
        )
        : (
          <div className="flex flex-col">
            <Link href="#" className="flex gap-3 text-[#323BD9] hover:text-[#0D16B0]">
              <PlusCircle />
              <span className="font-semibold">Agregar un nuevo item</span>
            </Link>
            <div className="flex snap-proximity overflow-visible snap-x scroll-pl-4 space-x-4 lg:scroll-pl-5 lg:space-x-5 overflow-x-auto py-6">
              {items.length
                ? (
                  items.map((item) => {
                    const completePrice = `$${item.price}/${item.frame.toLowerCase()} (${item.currency})`;
                    return (
                      <ItemCard
                        href="#"
                        title={item.name}
                        image={item.image}
                        key={item.id}
                        price={currencyToSpanish(completePrice)}
                      />);
                  })
                )
                : (
                  <div className="bg-white flex flex-col justify-center items-center p-5 min-h-[160px] w-full rounded-xl shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] m-1 ">
                    <EmptyItems />
                    <span className="text-black font-normal text-lg mt-5">Aún no tienes items</span>
                  </div>
                )}
            </div>
          </div>
        )}
    </div>
  );
};

const Reviews = ({ reviews }) => {
  return (
    <div className="flex flex-col gap-4 mt-6">
      <h2 className="font-bold text-lg">Calificación y comentarios</h2>
      <ReviewCard
        comments="Una de las cosas que más me impresionó del Smartwatch UltraX es su amplia gama de
        características y funcionalidades. Este reloj inteligente es realmente completo en
        términos de sus capacidades. Tiene seguimiento de actividad física, lo que me permite
        monitorizar mi ritmo cardíaco, contar los pasos, medir la distancia recorrida y las
        calorías quemadas durante mis entrenamientos."
        author="Juan Perez"
        rating={4.6}
      />
      {reviews.length
        ? (
          <div className="w-full flex snap-proximity snap-x scroll-pl-4 space-x-4 lg:scroll-pl-5 lg:space-x-5 overflow-x-auto py-6">
            {reviews.map((_, index) => (
              <ReviewCard
                comments="Comentarios"
                author="Juan Perez"
                rating={4.6}
                key={index}
              />
            ))}
          </div>
        )
        : (
          <div className="bg-white flex flex-col justify-center items-center p-5 min-h-[160px] w-full rounded-xl shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] mx-1 ">
            <EmptyReviews />
            <span className="text-black font-normal text-lg mt-5">Aún no tienes comentarios</span>
          </div>
        )}
    </div>
  );
};

export default withPageAuthRequired(MyProfile);
