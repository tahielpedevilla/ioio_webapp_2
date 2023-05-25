import { transformDate } from "@/utils/transformDate";
import Image from "next/image";
import AvatarFallback from "../../public/avatar-fallback.png";
import { useState } from "react";
import DefaultImage from "../../public/product-fallback.png";
import ArrowIncoming from "./icons/ArrowIncoming";
import Link from "next/link";

const RentCard = ({
  startDate,
  endDate,
  itemPrice,
  itemName,
  anotherPersonCompleteName,
  anotherPersonImage,
  itemImage,
  isIncoming,
  href
}) => {
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const startDateFormat = transformDate(startDate);
  const endDateFormat = transformDate(endDate);

  return (
    <Link href={href} className="flex items-start group bg-white justify-between shadow-[0px_0px_10px_rgba(0,_0,_0,_0.25)] rounded-xl p-4 lg:p-6">
      <div className="flex items-center gap-3 w-full h-full">
        <Image
          className={`${
            isLoading ? "grayscale blur-xl scale-110" : "grayscale-0 blur-0 scale-100"
          } object-cover group-hover:opacity-75 duration-700 ease-in-out w-full max-w-[90px] h-full lg:max-w-[150px] rounded-lg`}
          src={error ? DefaultImage : itemImage || DefaultImage}
          alt={itemName}
          width={127}
          height={156}
          onError={() => setError(true)}
          onLoadingComplete={() => setLoading(false)}
        />
        <div className="flex flex-col justify-center h-full w-full">
          <span className="text-sm lg:text-lg text-[#111111]">
            {endDateFormat === startDateFormat ? startDateFormat : startDateFormat + " - " + endDateFormat}
          </span>
          <div className="flex flex-col">
            <span className="text-lg lg:text-2xl text-[#111111] font-semibold">{itemPrice}</span>
            <span className="text-sm lg:text-xl text-[#111111] capitalize line-clamp-1">{itemName}</span>
          </div>
          <div className="flex items-center gap-3 mt-2">
            <Image
              className="rounded-full shrink-0 overflow-hidden w-[24px] lg:w-[24px] h-[24px] lg:h-[24px]"
              src={anotherPersonImage || AvatarFallback}
              alt={anotherPersonCompleteName}
              height={24}
              width={24}
            />
            <span className="text-[#666666] text-sm lg:text-base">{anotherPersonCompleteName}</span>
          </div>
        </div>
      </div>
      <ArrowIncoming classname={isIncoming ? "" : "rotate-180"}/>
    </Link>
  );
};

export default RentCard;
