import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import PaymentForm from "@/components/SubscriptionForm";
import { withPageAuthRequired } from "@auth0/nextjs-auth0/client";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_CLIENT_ID
);

const CheckoutSubscription = () => {
  return (
    <div className="min-h-screen flex justify-center items-center bg-[#FBFBFB]">
      <Elements stripe={stripePromise} >
        <PaymentForm />
      </Elements>
    </div>
  );
};

export default withPageAuthRequired(CheckoutSubscription);
