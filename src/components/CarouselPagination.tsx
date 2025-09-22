export type CarouselPaginationProps = {
  currentSlide: number;
  totalSlides: number;
  onSlideChange: (index: number) => void;
};

export const CarouselPagination = ({ currentSlide, totalSlides, onSlideChange }: CarouselPaginationProps) => {
  return (
    <div className="absolute text-[15px] box-border caret-transparent flex leading-[22.5px] break-words w-full z-[15] bottom-3 md:text-base md:leading-6">
      <div className="text-[15px] box-border caret-transparent block leading-[22.5px] break-words m-auto md:text-base md:leading-6">
        <ol className="text-[15px] items-center box-border caret-transparent flex leading-[22.5px] list-none break-words pl-0 md:text-base md:leading-6">
          {Array.from({ length: totalSlides }).map((_, index) => (
            <li 
              key={index}
              className={`text-[15px] bg-zinc-400 box-border caret-transparent h-2 leading-[22.5px] break-words text-left w-2 rounded-[100%] cursor-pointer transition-all duration-200 ${
                index === currentSlide 
                  ? 'opacity-100 transform-none md:opacity-100 md:transform-none' 
                  : 'opacity-60 scale-[0.75] md:opacity-60 md:scale-[0.75]'
              } ${index > 0 ? 'ml-1' : ''} md:text-base md:leading-6`}
              onClick={() => onSlideChange(index)}
            />
          ))}
        </ol>
      </div>
    </div>
  );
};
