/* eslint-disable camelcase */
import {
  CardCvcElement,
  CardExpiryElement,
  CardNumberElement,
  useElements,
  useStripe
} from "@stripe/react-stripe-js";
import { useRouter } from "next/router";
import { useState } from "react";

const PaymentForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const createSubscription = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const paymentMethod = await stripe.createPaymentMethod({
        type: "card",
        card: elements.getElement("cardNumber")
      });
      const response = await fetch("/api/create-subscription", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: "elias",
          email: "pedevillae@gmail.com",
          paymentMethod: paymentMethod.paymentMethod.id
        })
      });
      if (!response.ok) return router.push("/checkout-subscription?payment=unsuccessful");
      const data = await response.json();
      const confirm = await stripe.confirmCardPayment(data.clientSecret);
      if (confirm.error) return router.push("/checkout-subscription?payment=unsuccessful");
      router.push("/checkout-subscription?payment=active");
    } catch (err) {
      console.error(err);
      router.push("/checkout-subscription?payment=unsuccessful");
    }
  };

  const options = {
    style: {
      base: {
        color: "#000000",
        fontSize: "16px",
        "::placeholder": {
          color: "#BBBBBB"
        }
      },
      invalid: {
        color: "#fa755a",
        iconColor: "#fa755a"
      }
    }
  };

  return (
    <form className="flex flex-col items-start justify-start w-min h-full bg-white px-4 md:px-[128px] py-6 md:py-[40px] rounded-xl shadow-[0px_4px_8px_-4px_rgba(130,_130,_130,_0.5)]">
      <span className="text-[#000000] text-lg md:text-2xl font-bold mb-6">Datos de tarjeta</span>
      <div className=" flex flex-col w-min">
        <label className="font-normal text-sm text-[#666666]">Número de tarjeta
          <div className=" border rounded-md p-4 mt-1 bg-white">
            <CardNumberElement className="w-[250px]" options={options} />
          </div>
        </label>
        <div className="flex w-full justify-between mt-3 ">
          <label className="font-normal text-sm text-[#666666]">CVV
            <div className=" border rounded-md p-4 mt-1 bg-white">
              <CardCvcElement className="w-[100px]" options={options}/>
            </div>
          </label>
          <label className="font-normal text-sm text-[#666666]">Vencimiento
            <div className=" border rounded-md p-4 mt-1 bg-white">
              <CardExpiryElement className="w-[100px]" options={options} />
            </div>
          </label>
        </div>
      </div>
      <button
        className={`${loading ? "disable" : ""} font-semibold shrink-0 w-full flex justify-center items-center text-base bg-[#323BD9] hover:bg-[#0D16B0]  md:px-[35px] py-[9px] text-white rounded-full mt-[32px]`}
        onClick={createSubscription}
        disabled={loading}
      >
        {loading ? "Cargando" : "Suscribirme"}
      </button>
    </form>
  );
};

export default PaymentForm;
