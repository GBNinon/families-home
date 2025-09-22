import { ToolsCarouselPane } from "@/sections/MainContent/components/ToolsCarouselPane";
import { ToolsPagination } from "@/sections/MainContent/components/ToolsPagination";
import { useState, useEffect } from 'react';

export const ToolsCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const slides = [
    {
      href: "/babysitters-ibiza",
      title: "Family Tools",
      subtitle: "To find your Ibiza babysitter...",
      buttonText: "Ibiza Babysitters",
      imageUrl: "https://c.animaapp.com/mfpf3zdpNRfUXi/assets/transparent.png",
      imageAlt: ""
    },
    {
      href: "/fooddai",
      title: "Family Tools",
      subtitle: "For picky eaters...",
      buttonText: "Our Kids Food AI",
      imageUrl: "https://c.animaapp.com/mfpf3zdpNRfUXi/assets/transparent.png",
      imageAlt: ""
    }
  ];

  // Auto-advance slides - 2 seconds as specified
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [slides.length]);

  // Touch handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) setCurrentSlide((prev) => (prev + 1) % slides.length);
    if (isRightSwipe) setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative text-[15px] box-border caret-transparent block h-0 leading-[22.5px] break-words w-full overflow-hidden pb-[53%] rounded-xl md:text-base md:h-[460px] md:leading-6 md:pb-0">
      <div className="text-[15px] box-border caret-transparent h-full leading-[22.5px] break-words md:text-base md:leading-6">
        <div 
          className="absolute text-[15px] box-border caret-transparent flex h-full leading-[22.5px] min-h-full break-words w-[670px] left-0 top-0 transition-transform duration-300 ease-in-out md:relative md:text-base md:leading-6 md:w-[2480px] md:left-auto md:top-auto"
          style={{ transform: `translateX(-${currentSlide * 335}px)` }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {slides.map((slide, index) => (
            <ToolsCarouselPane
              key={index}
              href={slide.href}
              title={slide.title}
              subtitle={slide.subtitle}
              buttonText={slide.buttonText}
              imageUrl={slide.imageUrl}
              imageAlt={slide.imageAlt}
            />
          ))}
        </div>
        <ToolsPagination currentSlide={currentSlide} totalSlides={slides.length} onSlideChange={setCurrentSlide} />
      </div>
    </div>
  );
};
