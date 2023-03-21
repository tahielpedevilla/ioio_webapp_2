import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { DotButton, NextButton, PrevButton } from "./CarouselArrowsDotsButtons";
import Link from "next/link";

const BannerCarousel = ({ slides }) => {
  const options = {
    loop: true,
    delay: 5000
  };

  const [emblaRef, emblaApi] = useEmblaCarousel(options, [Autoplay()]);
  const [prevBtnEnabled, setPrevBtnEnabled] = useState(false);
  const [nextBtnEnabled, setNextBtnEnabled] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState([]);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setPrevBtnEnabled(emblaApi.canScrollPrev());
    setNextBtnEnabled(emblaApi.canScrollNext());
  }, [emblaApi, setSelectedIndex]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, setScrollSnaps, onSelect]);

  return (
    <>
      <div className="pt-6 pb-6 md:pb-10">
        <div className="overflow-hidden rounded-3xl" ref={emblaRef}>
          <div className="flex flex-row h-auto ml-[calc(16px_*_-1)]">
            {slides.map((slide, index) => (
              <Link href={`/search?q=${slide.link}`} className="flex-[0_0_100%] min-w-0 pl-4 relative" key={index}>
                <Image
                  className="rounded-3xl block sm:hidden object-cover w-full h-[240px]"
                  src="/banner-mobile.jpeg"
                  alt={slide.link}
                  width={690}
                  height={240}
                  priority
                />
                <Image
                  className="rounded-3xl hidden sm:block lg:hidden object-cover w-full h-[340px]"
                  src="/banner-tablet.jpeg"
                  alt={slide.link}
                  width={900}
                  height={340}
                  priority
                />
                <Image
                  className="rounded-3xl hidden lg:block object-cover w-full h-[340px]"
                  src="/banner-desktop.jpeg"
                  alt={slide.link}
                  width={1490}
                  height={340}
                  priority
                />
              </Link>
            ))}
          </div>
        </div>

        <PrevButton onClick={scrollPrev} enabled={prevBtnEnabled} />
        <NextButton onClick={scrollNext} enabled={nextBtnEnabled} />
      </div>

      <div className="z-10 absolute h-4 bottom-0 left-0 right-0 flex justify-center items-center">
        {scrollSnaps.map((_, index) => (
          <DotButton
            key={index}
            selected={index === selectedIndex}
            onClick={() => scrollTo(index)}
          />
        ))}
      </div>
    </>
  );
};

export default BannerCarousel;
