import { useEffect, useState } from "react";
import Head from "next/head";
import { withPageAuthRequired } from "@auth0/nextjs-auth0/client";
import ButtonFilter from "@/components/ButtonFilter";
import { getFilteredRentals, getUserData } from "@/services/myProfile";
import { currencyToSpanish } from "@/utils/transformPrice";
import { transformStepsNames } from "@/utils/transformStepsNames";
import RentCard from "@/components/RentCard";
import { EmptyItems } from "@/components/icons/EmptyItems";

const SKELETON_ARRAY = Array.from(Array(6).keys());

const Rentals = () => {
  const [direction, setDirection] = useState("ALL");
  const [step, setStep] = useState("");
  const [accessToken, setAccessToken] = useState("");
  const [userData, setUserData] = useState({});
  const [results, setResults] = useState([]);
  const [nextPage, setNextPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadingMoreResults, setLoadingMoreResults] = useState(false);

  const handleOnClickTab = (dir) => setDirection(dir);

  console.log(results);

  useEffect(() => {
    getUserData()
      .then((result) => {
        setAccessToken(result.accessToken);
        setUserData(result.userData);
      })
      .catch((error) => console.error("Error message:", error));
  }, []);

  useEffect(() => {
    if (accessToken) {
      setLoading(true);
      getFilteredRentals({ step, direction, page: 1, accessToken })
        .then((res) => {
          setNextPage(res.next);
          setResults(res.results);
          setLoading(false);
        })
        .catch((error) => console.error("Error message:", error));
    }
  }, [accessToken, step, direction]);

  const getMoreResults = () => {
    setLoadingMoreResults(true);
    getFilteredRentals({ step, direction, page: nextPage, accessToken })
      .then((res) => {
        setNextPage(res.next);
        setResults([...results, ...res.results]);
        setLoadingMoreResults(false);
      })
      .catch((error) => console.error("Error message:", error));
  };

  return (
    <>
      <Head>
        <title>Rentas | ioio</title>
      </Head>
      <>
        <main className="bg-[#FBFBFB] pb-12 pt-6">
          <div className="xl:container px-6 mx-auto">
            <TabNavigation direction={direction} handleOnClickTab={handleOnClickTab} />
            <RentalsFilters step={step} setStep={setStep} />
            <section className="py-10">
              {loading
                ? (
                  <RentalsSkeleton />
                )
                : results.length
                  ? (
                    <div className="flex flex-col">
                      <RentalsList results={results} userData={userData} />
                      {nextPage !== null && (
                        <button
                          className="px-6 lg:w-[300px] self-center py-2 mt-8 text-sm lg:text-base text-white rounded-full bg-[#323BD9] hover:bg-[#0D16B0] font-semibold"
                          onClick={getMoreResults}
                          disabled={loadingMoreResults}
                        >
                          {loadingMoreResults ? "Cargando..." : "Mostrar más"}
                        </button>
                      )}
                    </div>
                  )
                  : (
                    <div className="bg-white flex flex-col justify-center items-center p-5 min-h-[160px] w-full rounded-xl shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] lg:mt-10">
                      <EmptyItems />
                      <span className="text-black font-normal text-lg mt-5">Aún no tienes rentas</span>
                    </div>
                  )}
            </section>
          </div>
        </main>
      </>
    </>
  );
};

const RentalsFilters = ({ step, setStep }) => {
  const STEPS = ["REQUESTED", "PAID", "DELIVERED", "ENDED", "CANCELLED"];

  return (
    <div className="flex flex-row flex-wrap sm:justify-center mt-6 items-center gap-2 md:gap-4">
      {STEPS.map((stepName) => (
        <ButtonFilter
          className="px-1 py-1 lg:px-4 lg:py-2"
          key={stepName}
          text={transformStepsNames(stepName)}
          selected={step === stepName}
          onClick={() => setStep(stepName)}
        />
      ))}
    </div>
  );
};

const RentalsSkeleton = () => {
  return (
    <div className="w-full grid grid-cols-[repeat(auto-fill,_minmax(250px,1fr))] lg:grid-cols-[repeat(auto-fill,_minmax(450px,1fr))] place-content-center gap-x-10 gap-y-8">
      {SKELETON_ARRAY.map((_, index) => (
        <div
          className="flex bg-gray-100 animate-pulse flex-row h-full w-full items-center rounded-xl p-4 lg:p-6"
          key={index}
        >
          <div className="flex justify-between w-full flex-row">
            <div className="flex flex-row gap-3 w-full">
              <div className="w-full shrink-0 max-w-[90px] min-h-full flex lg:max-w-[150px] rounded-lg bg-gray-200 animate-pulse" />
              <div className="flex flex-col justify-center py-5 w-full">
                <div className="bg-gray-200 animate-pulse mt-2 lg:mt-4 max-w-[90%] md:max-w-[80%] w-full h-3 lg:h-5" />
                <div className="bg-gray-200 animate-pulse mt-2 lg:mt-4 max-w-[95%] lg:max-w-[60%] w-full h-3 lg:h-7" />
                <div className="bg-gray-200 animate-pulse mt-2 lg:mt-3 max-w-[80%] lg:max-w-[40%] w-full h-4 lg:h-6" />
                <div className="flex flex-row items-center mt-2 lg:mt-4 gap-2">
                  <div className="bg-gray-200 animate-pulse rounded-full w-7 h-7 shrink-0" />
                  <div className="bg-gray-200 animate-pulse max-w-[65%] w-full h-3 lg:h-5" />
                </div>
              </div>
            </div>
            <div className="bg-gray-200 animate-pulse w-7 lg:w-8 h-7 lg:h-8 shrink-0" />
          </div>
        </div>
      ))}
    </div>
  );
};

const RentalsList = ({ results, userData }) => {
  return (
    <div className="flex flex-col items-center">
      <div className="grid w-full grid-cols-[repeat(auto-fill,_minmax(250px,1fr))] lg:grid-cols-[repeat(auto-fill,_minmax(450px,1fr))] place-content-center gap-x-10 gap-y-8">
        {results.map((rent, i) => {
          try {
            const completePrice = `$${rent.item.price}/${rent.item.frame.toLowerCase()} (${
              rent.item.currency
            })`;

            const isIncoming = userData.user.id === rent.tenant.user.id;

            return (
              <RentCard
                key={i}
                startDate={rent.start}
                endDate={rent.end}
                itemPrice={currencyToSpanish(completePrice)}
                itemName={rent.item.name}
                anotherPersonCompleteName={
                  isIncoming
                    ? rent.landlord.user.first_name + " " + rent.landlord.user.last_name
                    : rent.tenant.user.first_name + " " + rent.tenant.user.last_name
                }
                anotherPersonImage={isIncoming ? rent.landlord.image : rent.tenant.image}
                itemImage={rent.item.image}
                isIncoming={isIncoming}
                href={`/my-profile/rentals/${rent.uuid}`}
              />
            );
          } catch (error) {
            return console.log(error);
          }
        })}
      </div>
    </div>
  );
};

const TabNavigation = ({ direction, handleOnClickTab }) => {
  return (
    <div className="flex justify-center">
      <button
        className={`border-b-2 px-4 py-2 border-b-[#000]/5 text-base lg:text-2xl font-bold ${
          direction === "ALL" ? "border-b-[#323BD9] text-[#323BD9]" : "text-[#666666]"
        }`}
        onClick={() => handleOnClickTab("ALL")}
      >
        Todas
      </button>
      <button
        className={`border-b-2 px-4 py-2 border-b-[#000]/5 text-base lg:text-2xl font-bold ${
          direction === "INCOMING" ? "border-b-[#323BD9] text-[#323BD9]" : "text-[#666666]"
        }`}
        onClick={() => handleOnClickTab("INCOMING")}
      >
        Entrantes
      </button>
      <button
        className={`border-b-2 px-4 py-2 border-b-[#000]/5 text-base lg:text-2xl font-bold ${
          direction === "OUTGOING" ? "border-b-[#323BD9] text-[#323BD9]" : "text-[#666666]"
        }`}
        onClick={() => handleOnClickTab("OUTGOING")}
      >
        Salientes
      </button>
    </div>
  );
};

export default withPageAuthRequired(Rentals);
