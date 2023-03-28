import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import DefaultImage from "../../public/product-fallback.png";

const ItemCard = ({ title, image, price, seller = "", href, key }) => {
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  return (
    <Link href={href} key={key} className="group">
      <div className="overflow-hidden rounded-xl">
        <Image
          className={`${
            isLoading ? "grayscale blur-xl scale-110" : "grayscale-0 blur-0 scale-100"
          } object-cover group-hover:opacity-75 duration-700 ease-in-out aspect-square w-full`}
          src={error ? DefaultImage : image || DefaultImage}
          alt={title}
          width={200}
          height={200}
          onError={() => setError(true)}
          onLoadingComplete={() => setLoading(false)}
        />
      </div>
      <div className="mt-2 flex flex-col">
        <span className="text-[#111111] text-xs lg:text-base font-bold">{price}</span>
        <span className="text-black text-xs lg:text-sm font-normal mt-[2px] ellipsis-two-lines">
          {title}
        </span>
        {seller !== "" && (
          <span className="ellipsis-two-lines text-[#666666] text-xs font-normal mt-[2px]">
            {seller}
          </span>
        )}
      </div>
    </Link>
  );
};

export default ItemCard;
