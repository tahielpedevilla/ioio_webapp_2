import { getPricesDetail } from "@/services/operations";
import { timeToPluralSpanish } from "@/utils/transformPrice";
import { withPageAuthRequired } from "@auth0/nextjs-auth0/client";
import { useMemo, useState } from "react";

const edit = () => {
  return (
    <div>edit</div>
  );
};

const PriceDetail = ({ item }) => {
  const [pricesDetail, setPricesDetail] = useState(undefined);
  useMemo(() => {
    getPricesDetail(item.id, item.price)
      .then(res => res.json())
      .then(json => setPricesDetail(json));
  }, []);

  return (
    <div className="bg-white rounded-lg shadow-[0px_4px_8px_-4px_rgba(130,_130,_130,_0.2)] mb-2 p-3">
      {pricesDetail && pricesDetail.price_breakdown.map((value, index) => {
        const completePrice = `$${value.value}${value.frame ? timeToPluralSpanish(value.frame.toLowerCase(), value.units) : ""} (${value.currency})`;
        return (
          <div key={index} className={`flex items-center justify-between gap-3 ${value.kind === "PROFIT" ? "bg-[#EBF6FF]" : "bg-transparent"}`}>
            <span>{value.name}</span>
            <span className="font-bold">{!value.add ? "-" : "" } {completePrice}</span>
          </div>);
      })}
    </div>
  );
};

export default withPageAuthRequired(edit);
