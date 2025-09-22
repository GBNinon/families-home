import { SearchWidget } from "@/sections/MainContent/components/SearchWidget";
import { CarouselWidget } from "@/sections/MainContent/components/CarouselWidget";
import { GridWidget } from "@/sections/MainContent/components/GridWidget";
import { ToolsCarouselWidget } from "@/sections/MainContent/components/ToolsCarouselWidget";
import { MapButtons } from "@/components/MapButtons";
import { MapWidget } from "@/sections/MainContent/components/MapWidget";
import { HeadlineWidget } from "@/sections/MainContent/components/HeadlineWidget";

export const MainContent = () => {
  return (
    <div className="relative text-[15px] box-border caret-transparent block leading-[22.5px] break-words z-[1] font-karla md:text-base md:leading-6">
      <div className="text-[15px] box-border caret-transparent leading-[22.5px] break-words md:text-base md:leading-6">
        <SearchWidget />
        <CarouselWidget />
        <GridWidget />
        <ToolsCarouselWidget />
        <MapButtons />
        <MapWidget />
        <HeadlineWidget />
      </div>
    </div>
  );
};
