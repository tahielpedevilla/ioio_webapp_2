import CategoryCard from "./CategoryCard";

const CategoryCarousel = ({ slides }) => {
  const SKELETON_ARRAY = Array.from(Array(10).keys());

  if (!slides) {
    return (
      <div className="w-full flex snap-proximity snap-x scroll-pl-4 space-x-4 lg:scroll-pl-5 lg:space-x-5 overflow-x-auto py-6">
        {SKELETON_ARRAY.map((_, index) => (
          <div className="flex flex-col w-[80px] lg:w-[140px]" key={index}>
            <span className="h-[80px] block rounded-full lg:h-[140px] w-[80px] lg:w-[140px] bg-gray-200 animate-pulse"></span>
            <span className="block bg-gray-200 animate-pulse mt-2 w-full h-3"></span>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="flex snap-proximity snap-x scroll-pl-4 space-x-4 lg:scroll-pl-5 lg:space-x-5 overflow-x-auto py-6">
      {slides.map((category, index) => {
        return (
          category.name !== "Other" && (
            <div
              className="flex-none snap-start w-[80px] lg:w-[140px] rounded-3xl min-w-0 relative"
              key={index}
            >
              <CategoryCard name={category.translations.name} image={category.image} href="#" />
            </div>
          )
        );
      })}
    </div>
  );
};

export default CategoryCarousel;
