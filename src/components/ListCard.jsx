import Link from "next/link";
import DefaultList from "./icons/DefaultList";
import Gift from "./icons/Gift";
import Star from "./icons/Star";

const ListCard = ({ href, name, items, kind, image }) => {
  const listNames = {
    FAVORITES: "Fovoritos",
    WISH_LIST: "Wish list",
    CUSTOM: name
  };

  return (
    <Link href={href} className="bg-[#ffffff] flex-none snap-start flex items-center py-3 pl-4 pr-7 lg:py-4 lg:pl-6 lg:pr-9 gap-4 h-full rounded-xl shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)]">
      {kind === "WISH_LIST" ? <Gift/> : kind === "FAVORITES" ? <Star/> : <DefaultList /> }
      <div className="flex flex-col">
        <span className="text-[#111111] font-bold text-lg">{listNames[kind]}</span>
        <span className="text-[#666666] text-sm">{items === 0 ? "Lista vacía" : `${items} items`}</span>
      </div>
    </Link>
  );
};

export default ListCard;
