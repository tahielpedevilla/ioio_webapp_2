import Link from "next/link";
import Star from "./icons/Star";

const ListCard = ({ name }) => {
  return (
    <Link href="#" className="flex-none snap-start flex items-center py-3 pl-5 pr-7 lg:py-4 lg:pl-7 lg:pr9 gap-4 h-full rounded-xl shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)]">
      <Star/>
      <div className="flex flex-col">
        <span className="text-[#111111] font-bold text-lg w-max">{name}</span>
        <span className="text-[#666666] font-normal text-sm">Lista vacía</span>
      </div>
    </Link>
  );
};

export default ListCard;
