import { useState } from "react";
import Head from "next/head";
import Image from "next/image";
import AvatarFallback from "../../../public/avatar-fallback.png";
import ReviewCard from "@/components/ReviewCard";
import UserIcon from "@/components/icons/UserIcon";
import Fingerprint from "@/components/icons/Fingerprint";
import Smartphone from "@/components/icons/Smartphone";
import Location from "@/components/icons/Location";
import Star from "@/components/icons/Star";

const User = () => {
  const [reviews] = useState([]);
  const stars = [1, 2, 3, 4, 5];

  return (
    <>
      <Head>
        <title>ioio | Mi Perfil</title>
      </Head>
      <main className="bg-[#FBFBFB] py-16">
        <div className="xl:container px-6 mx-auto custom-scrollbar">
          <div className="flex">
            <div className="flex flex-col lg:flex-row lg:gap-12">
              <div className="flex flex-col">
                <div className="flex items-center h-fit gap-3 w-fit">
                  <Image
                    className="rounded-full overflow-hidden w-[70px] lg:w-[100px] h-[70px] lg:h-[100px]"
                    src={AvatarFallback}
                    alt={"avatar " + "here the name"}
                    height={100}
                    width={100}
                  />
                  <span className="font-bold text-[#000000] text-lg lg:text-2xl">
                    Marcos Zapata
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-8">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clip-path="url(#clip0_675_26527)">
                      <path d="M11.4177 23.7404C11.0865 23.3715 3.30811 14.6398 3.30811 8.69184C3.30815 3.89916 7.20731 0 12 0C16.7928 0 20.6919 3.89916 20.6919 8.69184C20.6919 14.6397 12.9135 23.3715 12.5823 23.7404C12.2712 24.0869 11.7281 24.0862 11.4177 23.7404Z" fill="#FF5752"/>
                      <path d="M20.6918 8.69184C20.6918 3.89916 16.7926 0 12 0V24C12.2134 24 12.4268 23.9136 12.5823 23.7404C12.9134 23.3716 20.6918 14.6398 20.6918 8.69184Z" fill="#DB3A3C"/>
                      <path d="M12 13.0646C9.58862 13.0646 7.62695 11.1028 7.62695 8.69147C7.62695 6.28012 9.58872 4.31836 12 4.31836C14.4112 4.31836 16.373 6.28012 16.373 8.69147C16.373 11.1028 14.4112 13.0646 12 13.0646Z" fill="#EFEFEF"/>
                      <path d="M12 4.31836V13.0645C14.4113 13.0645 16.373 11.1028 16.373 8.69142C16.373 6.28008 14.4113 4.31836 12 4.31836Z" fill="#C5D8DF"/>
                    </g>
                    <defs>
                      <clipPath id="clip0_675_26527">
                        <rect width="24" height="24" fill="white"/>
                      </clipPath>
                    </defs>
                  </svg>
                  <span className="text-[#111111] text-sm lg:text-base">San Juan 1870, Ciudad de México</span>
                </div>
                <div className="flex gap-3 items-center mt-3">
                  <div className="flex h-6 items-center my-1">
                    {stars.map((_, index) => (
                      <Star width="24" height="24" key={index} />
                    ))}
                  </div>
                  <span className="text-sm lg:text-base text-[#666666]">2 Reseñas</span>
                </div>
              </div>
              <ul className="bg-white flex flex-col items-center justify-center rounded-xl py-3 px-4 text-[#111111] w-fit">
                <li className="flex gap-5 px-2 py-4 items-center">
                  <UserIcon />
                  <span className="text-sm lg:text-base">
                      Identify verified
                  </span>
                </li>
                <li className="flex gap-5 px-2 py-4 items-center">
                  <Fingerprint />
                  <span className="text-sm lg:text-base">
                      Identify verified
                  </span>
                </li>
                <li className="flex gap-5 px-2 py-4 items-center">
                  <Smartphone />
                  <span className="text-sm lg:text-base">
                      Identify verified
                  </span>
                </li>
                <li className="flex gap-5 px-2 py-4 items-center">
                  <Location />
                  <span className="text-sm lg:text-base">
                      Identify verified
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <Reviews reviews={reviews} />
        </div>
      </main>
    </>
  );
};

const Reviews = ({ reviews }) => {
  return (
    <div className="flex flex-col gap-4 mt-6">
      <h2 className="font-bold text-lg">Calificación y comentarios</h2>
      {reviews.length
        ? (
          <div className="w-full flex snap-proximity snap-x scroll-pl-4 space-x-4 lg:scroll-pl-5 lg:space-x-5 overflow-x-auto py-6">
            {reviews.map((_, index) => (
              <ReviewCard key={index} />
            ))}
          </div>
        )
        : (
          <span>No hay calificaciones</span>
        )}
    </div>
  );
};

export default User;
