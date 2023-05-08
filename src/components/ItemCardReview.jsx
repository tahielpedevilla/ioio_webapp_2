import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import DefaultImage from "../../public/product-fallback.png";

const ItemCardReview = ({
  itemPrice,
  itemName,
  itemImage,
  seller
}) => {
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  if (!itemName || !itemPrice) {
    return (
      (<div
        className="flex bg-gray-100 animate-pulse flex-row h-fit w-full items-center rounded-xl p-2 lg:p-3"
      >
        <div className="flex justify-between w-full flex-row">
          <div className="flex flex-row gap-1 w-full">
            <div className="w-full shrink-0 max-w-[90px] aspect-square flex lg:max-w-[100px] rounded-lg bg-gray-200 animate-pulse" />
            <div className="flex flex-col justify-center w-full">
              <div className="bg-gray-200 animate-pulse mt-2 lg:mt-4 max-w-[90%] md:max-w-[80%] w-full h-2 lg:h-3" />
              <div className="bg-gray-200 animate-pulse mt-2 lg:mt-4 max-w-[95%] lg:max-w-[60%] w-full h-2 lg:h-3" />
              <div className="bg-gray-200 animate-pulse mt-2 lg:mt-3 max-w-[80%] lg:max-w-[40%] w-full h-2 lg:h-3" />
              <div className="flex flex-row items-center mt-2 lg:mt-4 gap-2">
                <div className="bg-gray-200 animate-pulse rounded-full w-6 h-7 shrink-0" />
                <div className="bg-gray-200 animate-pulse max-w-[65%] w-full h-3 lg:h-5" />
              </div>
            </div>
          </div>
        </div>
      </div>)
    );
  };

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
          <div className="flex flex-col mt-1 lg:mt-2">
            <span className="text-lg lg:text-2xl text-[#111111] font-semibold">{itemPrice}</span>
            <span className="text-sm lg:text-xl text-[#111111] capitalize line-clamp-1">
              {itemName}
            </span>
            {seller !== "" && (
              <span className="line-clamp-2 text-[#666666] text-xs font-normal mt-[2px]">
                {seller}
              </span>
            )}
          </div>
          {/* <div className="flex items-center gap-2 mt-2 lg:mt-4 text-[#323BD9] hover:text-[#0D16B0]">
            <Edit />
            <span className="text-sm lg:text-base font-semibold">
              Editar item
            </span>
          </div> */}
        </div>
      </div>
    </Link>
  );
};

export default ItemCardReview;
