import Link from "next/link";
import Star from "./icons/Star";

const ListCard = ({ name }) => {
  return (
    <Link href="#" className="flex justify-center items-center py-5 pl-[19px] pr-[32px] gap-8 w-full h-fit rounded-xl shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)]">
      <Star/>
      <div className="flex flex-col">
        <span className="text-[#111111] font-bold text-lg w-max">{name}</span>
        <span className="text-[#666666] font-normal text-sm">Lista vacia</span>
      </div>
    </Link>
  );
};

export default ListCard;
