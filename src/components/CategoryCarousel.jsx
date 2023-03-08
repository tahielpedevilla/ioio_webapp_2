import { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { NextButton, PrevButton } from "./CarouselArrowsDotsButtons";
import ItemCardPrimary from "./ItemCardPrimary";

const CategoryCarousel = (props) => {
  const { slides, options } = props;
  const [emblaRef, emblaApi] = useEmblaCarousel(options);
  const [prevBtnEnabled, setPrevBtnEnabled] = useState(false);
  const [nextBtnEnabled, setNextBtnEnabled] = useState(false);

  const scrollPrev = useCallback(
    () => emblaApi && emblaApi.scrollPrev(),
    [emblaApi]
  );
  const scrollNext = useCallback(
    () => emblaApi && emblaApi.scrollNext(),
    [emblaApi]
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setPrevBtnEnabled(emblaApi.canScrollPrev());
    setNextBtnEnabled(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  return (
    <>
      <div className="pt-6 pb-6 md:pb-10 px-6">
        <div ref={emblaRef}>
          <div className="overflow-hidden flex flex-row h-auto ml-[calc(16px_*_-1)]">
            {slides.map((index) => (
              <div className="flex-[0_0_20%] rounded-3xl min-w-0 mr-4 relative" key={index}>
                <ItemCardPrimary title="Reloj Smart Negro" image="/imagen-card.png" price="$1800 MXN" seller="Mariana González" href="#" />
              </div>
            ))}
          </div>
        </div>

        <PrevButton onClick={scrollPrev} enabled={prevBtnEnabled} />
        <NextButton onClick={scrollNext} enabled={nextBtnEnabled} />
      </div>
    </>
  );
};

export default CategoryCarousel;
