/* eslint-disable camelcase */
import {
  CardCvcElement,
  CardExpiryElement,
  CardNumberElement,
  useElements,
  useStripe
} from "@stripe/react-stripe-js";
import Link from "next/link";

const PaymentForm = () => {
  const stripe = useStripe();
  const elements = useElements();

  const createSubscription = async (e) => {
    e.preventDefault();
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
      if (!response.ok) return alert("Payment unsuccessful!");
      const data = await response.json();
      console.log(data);
      const confirm = await stripe.confirmCardPayment(data.clientSecret);
      if (confirm.error) return alert("Payment unsuccessful!");
      alert("Payment Successful! Subscription active.");
    } catch (err) {
      console.error(err);
      alert("Payment failed! " + err.message);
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
    <form className="flex flex-col items-center justify-between w-min h-full">
      <div className=" flex flex-col w-min">
        <label className="font-normal text-sm">Número de tarjeta
          <div className=" border rounded-md p-4 mt-1 bg-white">
            <CardNumberElement className="w-[250px]" options={options} />
          </div>
        </label>
        <div className="flex w-full justify-between mt-3 ">
          <label className="font-normal text-sm">CVV
            <div className=" border rounded-md p-4 mt-1 bg-white">
              <CardCvcElement className="w-[100px]" options={options}/>
            </div>
          </label>
          <label className="font-normal text-sm">Vencimiento
            <div className=" border rounded-md p-4 mt-1 bg-white">
              <CardExpiryElement className="w-[100px]" options={options} />
            </div>
          </label>
        </div>
      </div>
      <div className="flex justify-between w-full">
        <Link href="/suscribe" className="font-semibold shrink-0 w-full md:w-min flex justify-center items-center text-base bg-[#EEEEEE] hover:bg-[#EEEEEE]  md:px-[35px] py-[9px] text-black rounded-full mt-[48px] md:mt-[35px]" >Atrás</Link>
        <button className="font-semibold shrink-0 w-full md:w-min flex justify-center items-center text-base bg-[#323BD9] hover:bg-[#0D16B0]  md:px-[35px] py-[9px] text-white rounded-full mt-[48px] md:mt-[35px]" onClick={createSubscription}>Suscribirme</button>
      </div>
    </form>
  );
};

export default PaymentForm;
