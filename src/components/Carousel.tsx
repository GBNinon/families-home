import { CarouselPane } from "@/components/CarouselPane";
import { CarouselPagination } from "@/components/CarouselPagination";
import { useState, useEffect } from 'react';

export const Carousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const slides = [
    {
      imageUrl: "https://c.animaapp.com/mfpf3zdpNRfUXi/img/27.jpg",
      imageAlt: "",
      imageSizes: "",
      linkHref: "/plans/i/90174630/27-ferry-excursion-to-formentera",
      title: "September Family Favorites",
      subtitle: "Plan #27: Ferry excursion to Formentera!"
    },
    {
      imageUrl: "https://c.animaapp.com/mfpf3zdpNRfUXi/img/23.jpg",
      imageAlt: "",
      imageSizes: "",
      linkHref: "/plans/i/90174630/23-chill-swim-glamp-parco-ibizas-boho-pool",
      title: "September Family Favorites",
      subtitle: "Plan #23: Glam at Parco's Boho pool"
    }
  ];

  // Auto-advance slides - 4 seconds as specified
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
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
    <div className="relative w-full h-48 rounded-xl overflow-hidden bg-gray-200 md:h-[460px]">
      <div className="h-full w-full">
        <div 
          className="flex h-full w-full transition-transform duration-300 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {slides.map((slide, index) => (
            <CarouselPane
              key={index}
              imageUrl={slide.imageUrl}
              imageAlt={slide.imageAlt}
              imageSizes={slide.imageSizes}
              linkHref={slide.linkHref}
              title={slide.title}
              subtitle={slide.subtitle}
            />
          ))}
        </div>
        <CarouselPagination currentSlide={currentSlide} totalSlides={slides.length} onSlideChange={setCurrentSlide} />
      </div>
    </div>
  );
};
