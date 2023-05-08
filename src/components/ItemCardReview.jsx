import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { transformDate } from "@/utils/transformDate";
import DefaultImage from "../../public/product-fallback.png";
import Edit from "./icons/Edit";

const ItemCardReview = ({
  startDate,
  endDate,
  itemPrice,
  itemName,
  itemImage
}) => {
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const startDateFormat = transformDate(startDate);
  const endDateFormat = transformDate(endDate);

  return (
    <Link href="#" className="flex items-start group lg:max-w-[560px] justify-between bg-white rounded-xl p-4 lg:p-6">
      <div className="flex items-center gap-5 w-full h-full">
        <Image
          className={`${
            isLoading ? "grayscale blur-xl scale-110" : "grayscale-0 blur-0 scale-100"
          } object-cover group-hover:opacity-75 duration-700 ease-in-out w-full max-w-[90px] h-full lg:max-w-[150px] rounded-lg`}
          src={error ? DefaultImage : itemImage || DefaultImage}
          alt={itemName}
          width={130}
          height={160}
          onError={() => setError(true)}
          onLoadingComplete={() => setLoading(false)}
        />
        <div className="flex flex-col justify-center h-full w-full">
          <span className="text-sm lg:text-lg text-[#111111]">
            {endDateFormat === startDateFormat ? startDateFormat : startDateFormat + " - " + endDateFormat}
          </span>
          <div className="flex flex-col mt-1 lg:mt-2">
            <span className="text-lg lg:text-2xl text-[#111111] font-semibold">{itemPrice}</span>
            <span className="text-sm lg:text-xl text-[#111111] capitalize line-clamp-1">
              {itemName} Lorem ipsum dolor, sit amet consectetur adipisicing elit. Veniam, saepe.
            </span>
          </div>
          <div className="flex items-center gap-2 mt-2 lg:mt-4 text-[#323BD9] hover:text-[#0D16B0]">
            <Edit />
            <span className="text-sm lg:text-base font-semibold">
              Editar item
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ItemCardReview;
