/* eslint-disable camelcase */
import { AuthorizeAccount, CheckStipeAccount } from "@/services/stripe";
import Cash from "./icons/Cash";
import Stripe from "stripe";
import { useRouter } from "next/router";
import { useEffect } from "react";
import Notification from "./Notification";

const PaymentInformationForm = ({ userData, accessToken }) => {
  const router = useRouter();
  const url = `https://connect.stripe.com/oauth/authorize?response_type=code&client_id=${process.env.NEXT_PUBLIC_STRIPE_CLIENT_ID_E}&scope=read_write`;

  const stripe = Stripe(process.env.STRIPE_CLIENT_ID_E);

  const { code, error } = router.query;

  useEffect(() => {
    if (code && userData.stripe && userData.stripe_user_id) {
      AuthorizeAccount({
        body: {
          test: true,
          code
        },
        accessToken
      });
    }
  }, [code]);

  const conectWithStripe = (e) => {
    router.push(url);
  };

  const checkStripe = () => {
    CheckStipeAccount();
  };

  const desconectStripe = () => {
    stripe.oauth.deauthorize({
      client_id: process.env.STRIPE_CLIENT_ID_E,
      stripe_user_id: userData.stripe_customer
    });
  };

  return (
    <div className="p-4 bg-white rounded-lg flex flex-col shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] w-full lg:max-w-[600px]">
      <div className="flex items-center gap-2 text-black">
        <Cash />
        <span className="text-lg lg:text-2xl font-bold">Información de pago</span>
      </div>
      <span className="mt-5 text-black">Llena esta seccion solo si planeas poner cosas en renta</span>
      {error && <Notification message="No pudimos conectar su cuenta de Stripe. Intenta nuevamente."/>}
      {userData.stripe
        ? <div className="flex items-center mt-2 gap-5">
          <button className="text-sm text-[#323BD9]" onClick={desconectStripe}>Desconectar Stripe</button>
          <button className="text-sm text-[#323BD9]" onClick={checkStripe}>Probar conexion</button>
        </div>
        : <div className="flex items-center mt-4 gap-5">
          <button className="text-sm text-[#323BD9]" onClick={conectWithStripe}>Conectar con Stripe</button>
        </div>}
    </div>
  );
};

export default PaymentInformationForm;
