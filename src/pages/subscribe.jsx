import Check from "@/components/icons/Check";
import { withPageAuthRequired } from "@auth0/nextjs-auth0/client";
import Head from "next/head";
import Link from "next/link";

const Subscribe = () => {
  return (
    <>
      <Head>
        <title>Suscripcion | ioio</title>
      </Head>
      <>
        <main className="bg-[#FBFBFB] py-16">
          <div className="xl:container px-6 mx-auto flex flex-col items-center">
            <div className="flex items-center">
              <h1 className="text-[#323BD9] font-semibold text-[28px] md:text-[60px] mr-[24px]">
          ioio más
              </h1>
              <svg
                className="hidden md:block"
                width="93"
                height="92"
                viewBox="0 0 93 92"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M46.5201 7.66602C25.3601 7.66602 8.18677 24.8393 8.18677 45.9993C8.18677 67.1593 25.3601 84.3327 46.5201 84.3327C67.6801 84.3327 84.8534 67.1593 84.8534 45.9993C84.8534 24.8393 67.6801 7.66602 46.5201 7.66602ZM65.6868 49.8327H50.3534V65.166H42.6868V49.8327H27.3534V42.166H42.6868V26.8327H50.3534V42.166H65.6868V49.8327Z"
                  fill="url(#paint0_linear_410_28987)"
                />
                <defs>
                  <linearGradient
                    id="paint0_linear_410_28987"
                    x1="9.03529"
                    y1="69.2121"
                    x2="89.9612"
                    y2="11.7121"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0.286487" stop-color="#7A37E6" />
                    <stop offset="1" stop-color="#7A37E6" stop-opacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <h2 className="text-[#111111] font-normal text-2xl leading-8 md:leading-[76px] md:text-[56px] max-w-[900px] text-center mt-4 lg:mt-10">
        ¡Publica todos los artículos y servicios que quieras!
            </h2>
            <h3 className="text-[#7A37E6] font-bold text-lg md:text-[28px] mt-8 lg:mt-12">
        Suscríbete por US$ 0,99 por mes
            </h3>
            <ul className="mt-5 gap-1 flex flex-col">
              <li className="flex items-center">
                <Check />
                <span className="text-[#323BD9] font-normal text-sm md:text-xl ml-2">
            Publicaciones ilimitadas
                </span>
              </li>
              <li className="flex items-center">
                <Check />
                <span className="text-[#323BD9] font-normal text-sm md:text-xl ml-2">
            Renta sin comisión
                </span>
              </li>
              <li className="flex items-center">
                <Check />
                <span className="text-[#323BD9] font-normal text-sm md:text-xl ml-2">
            Soporte prioritario
                </span>
              </li>
            </ul>
            <Link
              href="/checkout-subscription"
              className="font-semibold shrink-0 w-full md:w-fit flex justify-center items-center text-base bg-[#323BD9] hover:bg-[#0D16B0]  md:px-[150px] py-[9px] text-white rounded-full mt-[48px] md:mt-[35px]"
            >
        Suscribirme
            </Link>
          </div>
        </main>
      </>
    </>
  );
};

export default withPageAuthRequired(Subscribe);
