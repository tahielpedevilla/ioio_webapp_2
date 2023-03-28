import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const CategoryCard = ({ name, image, href }) => {
  const [isLoading, setLoading] = useState(true);

  return (
    <Link href={href} className="w-[80px] lg:w-[140px] flex flex-col justify-between">
      <div className="w-[80px] lg:w-[140px] h-[80px] lg:h-[140px] shadow-[0px_0px_4px_0px_rgba(0,0,0,25%)] flex items-center justify-center rounded-full overflow-hidden">
        <Image
          className={`${
            isLoading ? "grayscale blur-xl scale-110" : "grayscale-0 blur-0 scale-100"
          } object-cover w-[42px] h-[42px] lg:w-[73px] lg:h-[73px]`}
          src={image}
          alt={name}
          width={73}
          height={73}
          onLoadingComplete={() => setLoading(false)}
        />
      </div>
      <span className="ellipsis-two-lines mt-2 text-center text-[#111111] text-xs lg:text-sm">
        {name}
      </span>
    </Link>
  );
};

export default CategoryCard;
