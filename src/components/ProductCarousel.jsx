import useEmblaCarousel from "embla-carousel-react";
import ItemCard from "./ItemCard";
import { getItemsHome } from "@/services/itemsHome";
import { useEffect, useState } from "react";
import { currencyToSpanish } from "@/utils/transformPrice";
const ProductCarousel = ({ action, location }) => {
  const [items, setItems] = useState([]);
  const options = {
    dragFree: true,
    containScroll: "trimSnaps",
    align: "start"
  };

  const [emblaRef] = useEmblaCarousel(options);

  useEffect(() => {
    getItemsHome({ action, location }).then((response) => { setItems(response.results); });
  }, []);

  return (
    <div className="p-6 overflow-hidden">
      <div ref={emblaRef}>
        <div className="flex flex-row h-auto ml-[calc(16px_*_-1)]">
          {items.map((item, index) => (
            <div className="flex-[0_0_120px] lg:flex-[0_0_200px] rounded-3xl min-w-0 mr-4 relative" key={index}>
              <ItemCard title={item.name} image={item.image} price={currencyToSpanish(item.extras.price)} href="#" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductCarousel;
