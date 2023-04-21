import { useEffect, useState } from "react";
import Head from "next/head";
import ButtonFilter from "@/components/ButtonFilter";
import RentCard from "@/components/RentCard";
import { withPageAuthRequired } from "@auth0/nextjs-auth0/client";
import { EmptyItems } from "@/components/icons/EmptyItems";
import { getFilteredRentals, getUserData } from "@/services/myProfile";
import { currencyToSpanish } from "@/utils/transformPrice";
import { transformStepsNames } from "@/utils/transformStepsNames";

const SKELETON_ARRAY = Array.from(Array(7).keys());

const Rentals = () => {
  const [direction, setDirection] = useState("ALL");
  const [step, setStep] = useState("");
  const [accessToken, setAccessToken] = useState("");
  const [userData, setUserData] = useState({});
  const [results, setResults] = useState([]);
  const [nextPage, setNextPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadingMoreResults, setLoadingMoreResults] = useState(false);

  const STEPS = ["REQUESTED", "PAID", "DELIVERED", "ENDED", "CANCELLED"];

  const handleOnClickTab = (dir) => setDirection(dir);

  useEffect(() => {
    getUserData().then((result) => {
      setAccessToken(result.accessToken);
      setUserData(result.userData);
    }).catch((error) => console.log("Error message:", error));
  }, []);

  useEffect(() => {
    if (accessToken) {
      getFilteredRentals({ step, direction, page: 1, accessToken })
        .then((res) => {
          setNextPage(res.next);
          setResults(res.results);
          setLoading(false);
        })
        .catch((error) => console.log("Error message:", error));
    }
  }, [accessToken, step, direction]);

  const getMoreResults = () => {
    setLoadingMoreResults(true);
    getFilteredRentals({ step, direction, page: nextPage, accessToken }).then((res) => {
      setNextPage(res.next);
      setResults([...results, ...res.results]);
      setLoadingMoreResults(false);
    }).catch((error) => console.log("Error message:", error));
  };

  return (
    <>
      <Head>
        <title>Rentas | ioio</title>
      </Head>
      <>
        <main className="bg-[#FBFBFB] pb-12 pt-6">
          <div className="xl:container px-6 mx-auto">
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
            <section className="py-10">
              {loading
                ? (
                  <div className="w-full grid grid-cols-[repeat(auto-fill,_minmax(350px,1fr))] lg:grid-cols-[repeat(auto-fill,_minmax(500px,1fr))] justify-center gap-x-4 gap-y-6">
                    {SKELETON_ARRAY.map((_, index) => (
                      <div
                        className="flex flex-row h-full w-[250px] lg:w-[400px] gap-4 items-center"
                        key={index}
                      >
                        <div className="h-[120px] lg:h-[200px] w-[120px] lg:w-[200px] rounded-xl bg-gray-200 animate-pulse"></div>
                        <div className="flex flex-col h-[120px] lg:h-[200px] w-[120px] lg:w-[200px]">
                          <span className="block bg-gray-200 animate-pulse mt-[6px] w-2/3 h-4"></span>
                          <span className="block bg-gray-200 animate-pulse mt-[4px] w-1/3 h-3"></span>
                          <span className="block bg-gray-200 animate-pulse mt-[4px] w-1/3 h-3"></span>
                          <span className="block bg-gray-200 animate-pulse mt-[4px] w-1/3 h-3"></span>
                          <span className="block bg-gray-200 animate-pulse mt-[4px] w-1/3 h-3"></span>
                        </div>
                      </div>
                    ))}
                  </div>
                )
                : results.length
                  ? (
                    <div className="flex flex-col items-center">
                      <div className="grid w-full grid-cols-[repeat(auto-fill,_minmax(250px,1fr))] lg:grid-cols-[repeat(auto-fill,_minmax(450px,1fr))] place-content-center gap-x-10 gap-y-8">
                        {results.map((rent, i) => {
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
                            />
                          );
                        })}
                      </div>
                      {nextPage !== null && (
                        <button
                          className="px-6 lg:w-[300px] py-2 mt-8 text-sm lg:text-base text-white rounded-full bg-[#323BD9] hover:bg-[#0D16B0] font-semibold"
                          onClick={getMoreResults}
                          disabled={loadingMoreResults}
                        >
                          {loadingMoreResults
                            ? "Cargando..."
                            : "Mostrar más"
                          }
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

export default withPageAuthRequired(Rentals);
