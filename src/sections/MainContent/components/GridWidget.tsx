import { GridCell } from "@/sections/MainContent/components/GridCell";

export const GridWidget = () => {
  return (
    <div className="relative text-[15px] box-border caret-transparent block leading-[22.5px] break-words md:text-base md:leading-6">
      <div className="text-[15px] box-border caret-transparent leading-[22.5px] break-words mx-5 my-3 md:text-base md:leading-6">
        <div className="text-[15px] box-border caret-transparent block h-full leading-[22.5px] break-words md:text-base md:leading-6">
          <div className="text-[15px] box-border caret-transparent leading-[22.5px] break-words md:text-base md:leading-6">
            <div className="text-[15px] box-border caret-transparent leading-[22.5px] break-words md:text-base md:leading-6">
              <div className="text-[15px] box-border caret-transparent leading-[22.5px] break-words overflow-hidden md:text-base md:leading-6">
                <div className="text-[15px] box-border caret-transparent flex flex-wrap leading-[22.5px] max-w-none break-words w-full m-auto md:text-base md:leading-6 md:max-w-[980px]">
                  <GridCell
                    variant="pr-0.5 md:pr-[5px]"
                    imageUrl="https://c.animaapp.com/mfpf3zdpNRfUXi/assets/transparent.png"
                    href="/eatmaps"
                    title="All Best Family Food "
                    subtitle="SPOTS"
                  />
                  <GridCell
                    variant="pl-0.5"
                    imageUrl="https://c.animaapp.com/mfpf3zdpNRfUXi/assets/transparent.png"
                    href="/plans"
                    title="Top 100 Family Plans"
                    subtitle="ACTIVITIES"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
