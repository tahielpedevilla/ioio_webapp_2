import useEmblaCarousel from "embla-carousel-react";
import ItemCard from "./ItemCard";
import { WheelGesturesPlugin } from "embla-carousel-wheel-gestures";

const ProductCarousel = ({ slides }) => {
  const options = {
    dragFree: true,
    containScroll: "trimSnaps",
    align: "start"
  };
  const [emblaRef] = useEmblaCarousel(options, [WheelGesturesPlugin()]);

  return (
    <div className="p-6 overflow-hidden">
      <div ref={emblaRef}>
        <div className="flex flex-row h-auto ml-[calc(16px_*_-1)]">
          {slides.map((index) => (
            <div className="flex-[0_0_120px] lg:flex-[0_0_200px] rounded-3xl min-w-0 mr-4 relative" key={index}>
              <ItemCard title="Reloj Smart Negro. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis, quos." image="/imagen-card.png" price="$1800 MXN" href="#" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductCarousel;
