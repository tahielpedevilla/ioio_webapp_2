import useEmblaCarousel from "embla-carousel-react";
import CategoryCard from "./CategoryCard";
import { WheelGesturesPlugin } from "embla-carousel-wheel-gestures";

const CategoryCarousel = ({ slides }) => {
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
            <div className="flex-[0_0_80px] lg:flex-[0_0_140px] flex justify-center min-w-0 mr-5 relative" key={index}>
              <CategoryCard name="Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus consectetur optio error here" image="/coche.png" href="#" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryCarousel;
