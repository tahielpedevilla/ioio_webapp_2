import Image from "next/image";
import Link from "next/link";

const ItemCard = ({ title, image, price, seller = "", href, key }) => {
  return (
    <Link href={href} key={key}>
      <Image
        className="object-cover rounded-xl aspect-square w-full"
        src={image || "/product-fallback.png"}
        alt={title}
        width={200}
        height={200}
      />
      <div className="mt-2 flex flex-col">
        <span className="text-[#111111] text-xs lg:text-base font-bold">
          {price}
        </span>
        <span className="text-black text-xs lg:text-sm font-normal mt-[2px] ellipsis-two-lines">{title}</span>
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
