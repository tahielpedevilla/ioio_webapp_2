import Head from "next/head";
import Image from "next/image";
import AvatarFallback from "../../../public/avatar-fallback.png";
import ReviewCard from "@/components/ReviewCard";
import UserIcon from "@/components/icons/UserIcon";
import Fingerprint from "@/components/icons/Fingerprint";
import Smartphone from "@/components/icons/Smartphone";
import Location from "@/components/icons/Location";
import { getUserData, getUserDocuments, getUserReviews, getUserReviewsAverage, getUserReviewsCout } from "@/services/user";
import { getUserItems } from "@/services/myProfile";
import ItemCard from "@/components/ItemCard";
import { currencyToSpanish } from "@/utils/transformPrice";
import { EmptyItems } from "@/components/icons/EmptyItems";
import EmptyReviews from "@/components/icons/EmptyReviews";
import StarRating from "@/components/StarRating";

const User = ({ userData, userDocuments, reviews, publicItems, reviewAverage, reviewCount }) => {
  const identityVerified = userDocuments.find((element) => element.family === "SELFIE" && element.verified);
  const fingerprintVerified = userDocuments.find((element) => element.family === "ID" && element.verified);
  const phoneVerified = userDocuments.find((element) => element.family === "" && element.verified);
  const addressVerified = userDocuments.find((element) => element.family === "RESIDENCY_PROOF" && element.verified);

  return (
    <>
      <Head>
        <title>ioio | user {userData.user.first_name}</title>
      </Head>
      <main className="bg-[#FBFBFB] py-16">
        <div className="xl:container px-6 mx-auto custom-scrollbar">
          <div className="flex">
            <div className="flex flex-col lg:flex-row lg:gap-12">
              <div className="flex flex-col">
                <div className="flex items-center h-fit gap-3 w-fit">
                  <Image
                    className="rounded-full overflow-hidden object-cover w-[70px] lg:w-[100px] h-[70px] lg:h-[100px]"
                    src={userData.images.small || AvatarFallback}
                    alt={"avatar " + "here the name"}
                    height={100}
                    width={100}
                  />
                  <span className="font-bold text-[#000000] text-lg lg:text-2xl">
                    {userData.user.first_name + " " + userData.user.last_name}
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-8">
                  <Location />
                  <span className="text-[#111111] text-sm lg:text-base">{userData.location}</span>
                </div>
                <div className="flex gap-3 items-center mt-3">
                  <StarRating rating={reviewAverage} />
                  <span className="text-sm lg:text-base text-[#666666]">{reviewCount} Reseñas</span>
                </div>
              </div>
              <ul className="bg-white flex flex-col items-start justify-center rounded-xl py-3 px-4 text-[#111111] w-fit">
                <li className="flex gap-5 px-2 py-4 items-center">
                  <UserIcon />
                  <span className="text-sm lg:text-base">
                    {identityVerified ? "Identidad verificada" : "Identidad no verificada"}
                  </span>
                </li>
                <li className="flex gap-5 px-2 py-4 items-center">
                  <Fingerprint />
                  <span className="text-sm lg:text-base">
                    {fingerprintVerified ? "Huella verificada" : "Huella no verificada"}
                  </span>
                </li>
                <li className="flex gap-5 px-2 py-4 items-center">
                  <Smartphone />
                  <span className="text-sm lg:text-base">
                    {phoneVerified ? "Telefono verificad" : "Telefono no verificado"}
                  </span>
                </li>
                <li className="flex gap-5 px-2 py-4 items-center">
                  <Location />
                  <span className="text-sm lg:text-base">
                    {addressVerified ? "Direccion verificada" : "Direccion no verificada"}
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <Reviews reviews={reviews.results} />
          <Items items={publicItems.results} userName={userData.user.first_name}/>
        </div>
      </main>
    </>
  );
};

const Items = ({ items, userName }) => {
  return (
    <div className="flex flex-col gap-4 mt-6">
      <h2 className="font-bold text-lg">Productos de {userName}</h2>
      <div className="grid grid-cols-[repeat(auto-fit,_minmax(160px,1fr))] lg:grid-cols-[repeat(auto-fit,_minmax(250px,1fr))] justify-center gap-x-4 gap-y-6">
        {items.length
          ? items.map((item) => {
            const completePrice = `$${item.price}/${item.frame.toLowerCase()} (${item.currency})`;
            return (
              <ItemCard
                href="#"
                title={item.name}
                image={item.image}
                key={item.id}
                price={currencyToSpanish(completePrice)}
              />
            );
          })
          : <div className="bg-white flex flex-col justify-center items-center p-5 min-h-[160px] w-full rounded-xl shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] m-1 ">
            <EmptyItems/>
            <span className="text-black font-normal text-lg mt-5">Aún no tienes items</span>
          </div>}
      </div>
    </div>
  );
};

const Reviews = ({ reviews }) => {
  return (
    <div className="flex flex-col gap-4 mt-6">
      <h2 className="font-bold text-lg">Calificación y comentarios</h2>
      {reviews.length
        ? (
          <div className="w-full flex snap-proximity snap-x scroll-pl-4 space-x-4 lg:scroll-pl-5 lg:space-x-5 overflow-x-auto py-6">
            {reviews.map((review, index) => (
              <ReviewCard
                comments={review.comment}
                author={review.reviewer.user.first_name}
                rating={review.rate}
                key={index}
              />
            ))}
          </div>
        )
        : (
          <div className="bg-white flex flex-col justify-center items-center p-5 min-h-[160px] w-full rounded-xl shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] mx-1 ">
            <EmptyReviews/>
            <span className="text-black font-normal text-lg mt-5">Aún no tienes comentarios</span>
          </div>
        )}
    </div>
  );
};

export const getServerSideProps = async (context) => {
  try {
    const userUuid = context.params.id;
    const userId = 2;

    const userData = await getUserData(userUuid);
    const userDocuments = await getUserDocuments(userUuid);
    const reviews = await getUserReviews(userId);
    const reviewAverage = await getUserReviewsAverage(userId);
    const reviewCount = await getUserReviewsCout(userId);
    const publicItems = await getUserItems(userUuid);
    return {
      props: {
        userDocuments,
        userData,
        reviews,
        reviewAverage: reviewAverage.average,
        reviewCount: reviewCount.count,
        publicItems
      }
    };
  } catch (error) {
    console.error(error);
    return {
      props: {
        error: "Error obteniendo datos"
      }
    };
  }
};

export default User;
