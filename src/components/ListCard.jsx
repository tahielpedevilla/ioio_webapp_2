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
    <Link
      href={href}
      className="bg-[#ffffff] flex-none snap-start flex items-center py-3 pl-4 pr-7 lg:py-4 lg:pl-6 lg:pr-9 gap-4 h-full rounded-xl shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] max-w-[200px]"
    >
      <span className="flex shrink-0">
        {kind === "WISH_LIST" ? <Gift /> : kind === "FAVORITES" ? <Star /> : <DefaultList />}
      </span>
      <div className="flex flex-col">
        <span className="text-[#111111] font-bold text-lg line-clamp-1 break-all">
          {listNames[kind]}
        </span>
        <span className="text-[#666666] text-sm line-clamp-1 break-all">
          {items === 0 ? "Lista vacía" : `${items} items`}
        </span>
      </div>
    </Link>
  );
};

export default ListCard;
