import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getUserData, getUserItems, getUserReviews } from "@/services/myProfile";
import { withPageAuthRequired } from "@auth0/nextjs-auth0/client";
import PlusCircle from "@/components/icons/PlusCircle";
import ItemCard from "@/components/ItemCard";
import ListCard from "@/components/ListCard";
import ReviewCard from "@/components/ReviewCard";
import AvatarFallback from "../../../public/avatar-fallback.png";

const MyProfile = () => {
  const [reviews, setReviews] = useState([]);
  const [items, setItems] = useState([]);
  const [userData, setUserData] = useState({});

  useEffect(() => {
    getUserData().then((result) => setUserData(result.userData));
  }, []);

  useEffect(() => {
    if (userData) {
      getUserItems(userData.uuid).then((result) => setItems(result));
      getUserReviews(userData.id).then((result) => setReviews(result));
    }
  }, [userData]);

  if (!userData.uuid) return;

  return (
    <>
      <Head>
        <title>ioio | Mi Perfil</title>
      </Head>
      <main className="bg-[#FBFBFB] pb-16">
        <div className="xl:container px-6 mx-auto">
          <div className="inline-flex items-center text-base justify-center outline-none gap-x-3 mt-5">
            <Image
              className="rounded-full overflow-hidden w-[50px] lg:w-[100px] h-[50px] lg:h-[100px]"
              src={userData.image || AvatarFallback}
              alt={"avatar " + userData.user.first_name}
              height={100}
              width={100}
            />
            <div className="flex flex-col gap-y-1">
              {userData.user.first_name && (
                <span className="font-bold text-[#111111] text-2xl">
                  {userData.user.first_name + " " + userData.user.last_name}{" "}
                </span>
              )}
              {userData.location && (
                <span className="font-normal text-[#111111] text-sm">{userData.location}</span>
              )}
              <Link href="#" className="font-semibold text-base text-[#323BD9]">
            Editar perfil
              </Link>
            </div>
          </div>
          {userData.subscriptions.length === 0 && <BannerMas />}
          <MisListas />
          <MisItems items={items} suscribed={userData.subscriptions} />
          <MisCalificaciones reviews={reviews} />
        </div>
      </main>
    </>
  );
};

const BannerMas = () => {
  return (
    <div
      href="/subscribe"
      className="flex items-center justify-center gap-[18px] bg-[#7A37E6] rounded-3xl px-4 py-5 mt-10"
    >
      <svg
        className="w-[100px]"
        width="60"
        height="24"
        viewBox="0 0 60 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M20.0219 6.78594C21.8406 6.78594 23.2281 7.25 24.1844 8.17813C25.15 9.10625 25.6328 10.5922 25.6328 12.6359V23H20.1344V14.3375C20.1344 13.1281 19.9703 12.2891 19.6422 11.8203C19.3234 11.3422 18.8453 11.1031 18.2078 11.1031C17.3172 11.1031 16.6984 11.4922 16.3516 12.2703C16.0141 13.0484 15.8453 14.15 15.8453 15.575V23H10.3328V14.3375C10.3328 13.5688 10.2625 12.95 10.1219 12.4813C9.99062 12.0031 9.78906 11.6563 9.51719 11.4406C9.24531 11.2156 8.90312 11.1031 8.49062 11.1031C7.8625 11.1031 7.37031 11.2953 7.01406 11.6797C6.66719 12.0547 6.42344 12.6078 6.28281 13.3391C6.14219 14.0703 6.07187 14.9656 6.07187 16.025V23H0.573437V7.06719H4.72187L5.52344 9.03594H5.67812C5.95937 8.60469 6.32031 8.22031 6.76094 7.88281C7.21094 7.54531 7.74062 7.27813 8.35 7.08125C8.96875 6.88438 9.67187 6.78594 10.4594 6.78594C11.6312 6.78594 12.5969 6.98281 13.3562 7.37656C14.1156 7.77031 14.7344 8.31406 15.2125 9.00781H15.3812C15.8875 8.29531 16.5391 7.74688 17.3359 7.3625C18.1328 6.97813 19.0281 6.78594 20.0219 6.78594ZM37.15 6.78594C39.1656 6.78594 40.7406 7.2875 41.875 8.29063C43.0094 9.28438 43.5766 10.7047 43.5766 12.5516V23H39.7656L38.7109 20.8906H38.5984C38.1484 21.4531 37.6844 21.9125 37.2062 22.2688C36.7375 22.6156 36.1984 22.8688 35.5891 23.0281C34.9797 23.1969 34.2344 23.2812 33.3531 23.2812C32.4344 23.2812 31.6094 23.0937 30.8781 22.7188C30.1469 22.3438 29.5703 21.7766 29.1484 21.0172C28.7266 20.2578 28.5156 19.2969 28.5156 18.1344C28.5156 16.4281 29.1062 15.1625 30.2875 14.3375C31.4687 13.5125 33.1797 13.0484 35.4203 12.9453L38.0781 12.8609V12.6359C38.0781 11.9234 37.9 11.4172 37.5437 11.1172C37.1969 10.8172 36.7281 10.6672 36.1375 10.6672C35.5094 10.6672 34.8062 10.7797 34.0281 11.0047C33.2594 11.2203 32.4859 11.5016 31.7078 11.8484L30.1187 8.22031C31.0375 7.75156 32.0781 7.39531 33.2406 7.15156C34.4031 6.90781 35.7062 6.78594 37.15 6.78594ZM38.1062 15.8844L36.8406 15.9406C35.8281 15.9781 35.1156 16.1563 34.7031 16.475C34.3 16.7844 34.0984 17.2297 34.0984 17.8109C34.0984 18.3547 34.2437 18.7578 34.5344 19.0203C34.825 19.2734 35.2094 19.4 35.6875 19.4C36.3531 19.4 36.9203 19.1891 37.3891 18.7672C37.8672 18.3453 38.1062 17.7969 38.1062 17.1219V15.8844ZM43.3094 0.935938V1.23125C42.9719 1.50313 42.5406 1.83594 42.0156 2.22969C41.4906 2.61406 40.9328 3.01719 40.3422 3.43906C39.7609 3.85156 39.1937 4.24531 38.6406 4.62031C38.0969 4.99531 37.6281 5.30469 37.2344 5.54844H33.5781V5.14063C33.9062 4.78438 34.3 4.3625 34.7594 3.875C35.2187 3.37813 35.6781 2.87188 36.1375 2.35625C36.5969 1.84063 36.9812 1.36719 37.2906 0.935938H43.3094ZM59.1578 18.1063C59.1578 19.1188 58.9328 20.0141 58.4828 20.7922C58.0328 21.5703 57.3109 22.1797 56.3172 22.6203C55.3328 23.0609 54.0344 23.2812 52.4219 23.2812C51.2875 23.2812 50.2703 23.2203 49.3703 23.0984C48.4797 22.9766 47.575 22.7422 46.6563 22.3953V17.9938C47.6594 18.4531 48.6813 18.7859 49.7219 18.9922C50.7625 19.1891 51.5828 19.2875 52.1828 19.2875C52.8016 19.2875 53.2516 19.2219 53.5328 19.0906C53.8234 18.95 53.9688 18.7438 53.9688 18.4719C53.9688 18.2375 53.8703 18.0406 53.6734 17.8813C53.4859 17.7125 53.1438 17.5203 52.6469 17.3047C52.1594 17.0891 51.4703 16.7984 50.5797 16.4328C49.6984 16.0672 48.9625 15.6688 48.3719 15.2375C47.7906 14.8063 47.3547 14.2906 47.0641 13.6906C46.7734 13.0906 46.6281 12.3547 46.6281 11.4828C46.6281 9.92656 47.2281 8.75469 48.4281 7.96719C49.6281 7.17969 51.2172 6.78594 53.1953 6.78594C54.2453 6.78594 55.2344 6.90313 56.1625 7.1375C57.0906 7.3625 58.0516 7.69531 59.0453 8.13594L57.5406 11.6797C56.7531 11.3234 55.9563 11.0375 55.15 10.8219C54.3438 10.6063 53.7016 10.4984 53.2234 10.4984C52.7922 10.4984 52.4594 10.5547 52.225 10.6672C51.9906 10.7797 51.8734 10.9438 51.8734 11.1594C51.8734 11.3563 51.9531 11.5297 52.1125 11.6797C52.2813 11.8297 52.5953 12.0031 53.0547 12.2C53.5141 12.3969 54.1844 12.6734 55.0656 13.0297C55.9938 13.4047 56.7578 13.8078 57.3578 14.2391C57.9672 14.6609 58.4172 15.1766 58.7078 15.7859C59.0078 16.3953 59.1578 17.1688 59.1578 18.1063Z"
          fill="white"
        />{" "}
      </svg>

      <div className="flex flex-col gap-4">
        <span className="font-bold text-base text-[#ffffff]">
          ¡Empieza a publicar ya, renta y vende sin comisión!
        </span>
        <Link
          href="/subscribe"
          className="text-[#7A37E6] font-semibold text-base py-2 px-8 bg-[#ffffff] rounded-full flex justify-center items-center w-fit"
        >
          Suscribirme
        </Link>
      </div>
    </div>
  );
};

const MisListas = () => {
  const lists = ["Favoritos", "Guardados", "Me gusta", "Herramientas"];
  return (
    <div className="flex flex-col gap-[17px] mt-7">
      <h2 className="font-bold text-lg ">Mis listas</h2>
      <Link href="#" className="flex gap-3">
        <PlusCircle />
        <span className="text-[#323BD9] font-semibold text-base">Agregar una nueva lista</span>
      </Link>
      <div className="flex overflow-scroll p-1 gap-6">
        {lists.map((list, index) => (
          <ListCard key={index} name={list} />
        ))}
      </div>
    </div>
  );
};

const MisItems = ({ items, suscribed }) => {
  if (suscribed.length === 0) {
    return (
      <Link href="/subscription" className="flex flex-col gap-[17px] mt-7">
        <h2 className="font-bold text-lg ">Mis Items</h2>
        <div className="flex gap-8 w-full p-5 shadow-[0px_0px_10px_rgba(0,_0,_0,_0.25)] rounded-3xl">
          <Image src="/isotipo.svg" width={55} height={41}></Image>
          <span className="text-base leading-[21px] font-semibold">
            <span className="font-bold">Suscríbete</span> y agrega tu primer item
          </span>
        </div>
      </Link>
    );
  }

  return (
    <div className="flex flex-col gap-[17px] mt-7">
      <h2 className="font-bold text-lg ">Mis Items</h2>
      <Link href="#" className="flex gap-3">
        <PlusCircle />
        <span className="text-[#323BD9] font-semibold text-base">Agregar una nueva item</span>
      </Link>
      <div className="flex overflow-scroll p-1 gap-[15px]">
        {items.length
          ? (
            items.map((_, index) => (
              <ItemCard key={index} title={"product"} href={"#"} price={"250"} />
            ))
          )
          : (
            <span>no hay items</span>
          )}
      </div>
    </div>
  );
};

const MisCalificaciones = ({ reviews }) => {
  return (
    <div className="flex flex-col gap-[17px] mt-7">
      <h2 className="font-bold text-lg ">Calificación y comentarios</h2>
      <div className="flex overflow-scroll p-1 gap-[15px]">
        {reviews.length
          ? (
            reviews.map((_, index) => <ReviewCard key={index} />)
          )
          : (
            <span>no hay calificaciones</span>
          )}
      </div>
    </div>
  );
};

export default withPageAuthRequired(MyProfile);
