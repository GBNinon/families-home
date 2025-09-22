import { ToolsCarousel } from "@/sections/MainContent/components/ToolsCarousel";

export const ToolsCarouselWidget = () => {
  return (
    <div className="relative text-[15px] box-border caret-transparent block leading-[22.5px] break-words md:text-base md:leading-6">
      <div className="text-[15px] box-border caret-transparent leading-[22.5px] break-words mx-5 my-3 md:text-base md:leading-6">
        <div className="text-[15px] box-border caret-transparent block h-full leading-[22.5px] break-words md:text-base md:leading-6">
          <div className="text-[15px] box-border caret-transparent leading-[22.5px] break-words md:text-base md:leading-6">
            <div className="text-[15px] box-border caret-transparent leading-[22.5px] break-words rounded-xl md:text-base md:leading-6">
              <ToolsCarousel />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
