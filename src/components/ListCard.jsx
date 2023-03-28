import Link from "next/link";
import Star from "./icons/Star";

const ListCard = ({ name }) => {
  return (
    <Link
      href="#"
      className="flex-none snap-start flex items-center py-3 pl-4 pr-7 lg:py-4 lg:pl-6 lg:pr-9 gap-4 h-full rounded-xl shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)]"
    >
      <Star />
      <div className="flex flex-col">
        <span className="text-[#111111] font-bold text-lg">{name}</span>
        <span className="text-[#666666] text-sm">Lista vacía</span>
      </div>
    </Link>
  );
};

export default ListCard;
