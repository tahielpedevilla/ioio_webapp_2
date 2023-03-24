import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import PaymentForm from "@/components/SubscriptionForm";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_CLIENT_ID
);

export default function Payment () {
  return (
    <div className="min-h-screen flex justify-center items-center bg-[#FBFBFB]">
      <Elements stripe={stripePromise} >
        <PaymentForm />
      </Elements>
    </div>
  );
}
