import { getPricesDetail } from "@/services/operations";
import { timeToPluralSpanish } from "@/utils/transformPrice";
import { useEffect, useState } from "react";

export const PriceDetail = ({ item, options }) => {
  const [pricesDetail, setPricesDetail] = useState(undefined);

  useEffect(() => {
    getPricesDetail(item.uuid, options)
      .then(res => res.json())
      .then(json => {
        if (json.price_breakdown) { setPricesDetail(json); }
      })
      .catch(err => console.log(err.message));
  }, [item, options]);

  if (!pricesDetail) return;

  return (
    <div className="">
      <span className="text-lg font-bold">Valor y Precio</span>
      <div className="flex flex-col mt-5 mb-2">
        {pricesDetail && pricesDetail.price_breakdown.map((value, index) => {
          const completePrice = `$${value.value}${value.frame ? timeToPluralSpanish(value.frame.toLowerCase(), value.units) : ""} (${value.currency})`;
          return (
            <div key={index} className="flex flex-row w-full bg-[#EBF6FF] px-4 py-3 shrink-0 gap-2 border-b border-[#BBBBBB] items-center justify-between">
              <span>{value.name}</span>
              <span className="font-bold">{!value.add ? "-" : "" } {completePrice}</span>
            </div>);
        })}
      </div>
      <span className="font-normal text-sm text-[#666666]">* Estos precios y tarifas no incluyen transporte ni gastos de envio.</span>
    </div>
  );
};
