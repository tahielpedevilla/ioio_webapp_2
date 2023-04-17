import ButtonFilter from "@/components/ButtonFilter";
import RentCard from "@/components/RentCard";
import { EmptyItems } from "@/components/icons/EmptyItems";
import { getFilteredRentals, getUserData } from "@/services/myProfile";
import { currencyToSpanish } from "@/utils/transformPrice";
import { transformStepsNames } from "@/utils/transformStepsNames";
import { withPageAuthRequired } from "@auth0/nextjs-auth0/client";
import { useEffect, useState } from "react";

const Index = () => {
  const [direction, setDirection] = useState("ALL");
  const [step, setStep] = useState("");
  const [accessToken, setAccessToken] = useState("");
  const [userData, setUserData] = useState({});
  const [results, setResults] = useState([]);
  const [nextPage, setNextPage] = useState(null);
  const [loading, setLoading] = useState(true);

  const STEPS = ["REQUESTED", "PAID", "DELIVERED", "ENDED", "CANCELLED"];

  const onTabClick = (dir) => setDirection(dir);

  useEffect(() => {
    getUserData().then((result) => {
      setAccessToken(result.accessToken);
      setUserData(result.userData);
    });
  }, []);

  useEffect(() => {
    if (accessToken) {
      getFilteredRentals({ step, direction, page: 1, accessToken }).then((res) => {
        setNextPage(res.next);
        setResults(res.results);
        setLoading(false);
      });
    }
  }, [accessToken, step, direction]);

  const getMoreResults = () => {
    getFilteredRentals({ step, direction, page: nextPage, accessToken }).then((res) => {
      setNextPage(res.next);
      setResults([...results, ...res.results]);
    });
  };

  const SKELETON_ARRAY = Array.from(Array(7).keys());

  return (
    <div>
      <div className="">
        <button className={`${direction === "ALL" ? "border-b border-[#323BD9] text-[#323BD9]" : "text-[#666666]"}`} onClick={() => onTabClick("ALL")}>Todas</button>
        <button className={`${direction === "INCOMING" ? "border-b border-[#323BD9] text-[#323BD9]" : "text-[#666666]"}`} onClick={() => onTabClick("INCOMING")}>Entrantes</button>
        <button className={`${direction === "OUTGOING" ? "border-b border-[#323BD9] text-[#323BD9]" : "text-[#666666]"}`} onClick={() => onTabClick("OUTGOING")}>Salientes</button>
      </div>
      <div className="flex flex-row items-center gap-2 md:gap-4">
        {STEPS.map((stepName, i) => (
          <ButtonFilter
            key={i}
            text={transformStepsNames(stepName)}
            selected={step === stepName}
            onClick={() => setStep(stepName)}
          />
        ))}
      </div>
      <div className="">

        { loading
          ? <div className="w-full snap-proximity snap-x space-x-4 lg:space-x-5 py-6 grid grid-cols-[repeat(auto-fill,_minmax(350px,1fr))] lg:grid-cols-[repeat(auto-fill,_minmax(500px,1fr))] justify-center gap-x-4 gap-y-6">
            {SKELETON_ARRAY.map((_, index) => (
              <div className="flex flex-row h-full w-[250px] lg:w-[400px] gap-4 items-center" key={index}>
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
          : results.length
            ? <div className="">
              {results.map((rent, i) => {
                const completePrice = `$${rent.item.price}/${rent.item.frame.toLowerCase()} (${rent.item.currency})`;
                const isIncoming = userData.user.id === rent.tenant.user.id;
                return (
                  <RentCard
                    key={i}
                    startDate={rent.start}
                    endDate={rent.end}
                    itemPrice={currencyToSpanish(completePrice)}
                    itemName={rent.item.name}
                    anotherPersonCompleteName={ isIncoming ? rent.landlord.user.first_name + " " + rent.landlord.user.last_name : rent.tenant.user.first_name + " " + rent.tenant.user.last_name}
                    anotherPersonImage={isIncoming ? rent.landlord.image : rent.tenant.image}
                    itemImage={rent.item.image}
                    isIncoming={isIncoming}
                  />);
              })}
              {nextPage !== null && <button onClick={getMoreResults}>Mostrar más</button>}
            </div>
            : <div className="bg-white flex flex-col justify-center items-center p-5 min-h-[160px] w-full rounded-xl shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] m-1 ">
              <EmptyItems />
              <span className="text-black font-normal text-lg mt-5">Aún no tienes rentas</span>
            </div>
        }
      </div>
    </div>
  );
};

export default withPageAuthRequired(Index);
