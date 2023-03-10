import useEmblaCarousel from "embla-carousel-react";
import CategoryCard from "./CategoryCard";

const CategoryCarousel = ({ slides }) => {
  const options = {
    dragFree: true,
    containScroll: "trimSnaps",
    align: "start"
  };
  const [emblaRef] = useEmblaCarousel(options);

  return (
    <div className="p-6 overflow-hidden">
      <div ref={emblaRef}>
        <div className="flex flex-row h-auto ml-[calc(16px_*_-1)]">
          {slides.map((category, index) => {
            return (category.name !== "Other"
              ? (<div className="flex-[0_0_80px] lg:flex-[0_0_140px] flex justify-center min-w-0 mr-5 relative" key={index}>
                <CategoryCard name={category.translations.name} image={category.image} href="#" />
              </div>)
              : null
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CategoryCarousel;
