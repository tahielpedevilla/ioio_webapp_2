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
  isIncoming
}) => {
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const startDateFormat = transformDate(startDate);
  const endDateFormat = transformDate(endDate);

  return (
    <Link href="#" className="flex items-start justify-between w-fit">
      <div className="flex items-center">
        <Image
          className={`${
            isLoading ? "grayscale blur-xl scale-110" : "grayscale-0 blur-0 scale-100"
          } object-cover group-hover:opacity-75 duration-700 ease-in-out aspect-square w-full max-w-[150px]`}
          src={error ? DefaultImage : itemImage || DefaultImage}
          alt={"imagen " + itemName}
          width={200}
          height={200}
          onError={() => setError(true)}
          onLoadingComplete={() => setLoading(false)}
        />
        <div className="flex flex-col">
          <span>{endDateFormat === startDateFormat ? startDateFormat : startDateFormat + " - " + endDateFormat}</span>
          <span>{itemPrice}</span>
          <span>{itemName}</span>
          <div className="flex">
            <Image
              className="rounded-full overflow-hidden w-[24px] lg:w-[24px] h-[24px] lg:h-[24px]"
              src={anotherPersonImage || AvatarFallback}
              alt={"avatar " + "here the name"}
              height={24}
              width={24}
            />
            <span>{anotherPersonCompleteName}</span>
          </div>
        </div>
      </div>
      <ArrowIncoming classname={isIncoming ? "" : "rotate-180"}/>
    </Link>
  );
};

export default RentCard;
