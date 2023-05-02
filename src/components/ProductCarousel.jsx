import ItemCard from "./ItemCard";
import { getItemsHome } from "@/services/itemsHome";
import { useEffect, useState } from "react";
import { currencyToSpanish } from "@/utils/transformPrice";

const ProductCarousel = ({ action, location }) => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    getItemsHome({ action, location }).then((response) => setItems(response.results));
  }, []);

  const SKELETON_ARRAY = Array.from(Array(7).keys());

  if (!items.length) {
    return (
      <div className="w-full flex snap-proximity snap-x scroll-pl-4 space-x-4 lg:scroll-pl-5 lg:space-x-5 overflow-x-auto py-6">
        {SKELETON_ARRAY.map((_, index) => (
          <div className="flex flex-col h-full w-[120px] lg:w-[200px]" key={index}>
            <div className="h-[120px] lg:h-[200px] w-[120px] lg:w-[200px] rounded-xl bg-gray-200 animate-pulse"></div>
            <span className="block bg-gray-200 animate-pulse mt-[6px] w-2/3 h-4"></span>
            <span className="block bg-gray-200 animate-pulse mt-[4px] w-1/3 h-3"></span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex snap-proximity snap-x scroll-pl-4 space-x-4 lg:scroll-pl-5 lg:space-x-5 overflow-x-auto py-6">
      {items.map((item, index) => (
        <div
          className="flex-none snap-start w-[120px] lg:w-[200px] min-w-0 relative"
          key={index}
        >
          <ItemCard
            title={item.name}
            image={item.image}
            price={currencyToSpanish(item.extras.price)}
            href={`/item/${item.link}`}
          />
        </div>
      ))}
    </div>
  );
};

export default ProductCarousel;
