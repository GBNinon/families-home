import { ShortcutGrid } from "@/sections/MainContent/components/ShortcutGrid";

export const HeadlineWidget = () => {
  return (
    <div className="relative text-[15px] box-border caret-transparent block leading-[22.5px] break-words md:text-base md:leading-6">
      <div className="text-[15px] box-border caret-transparent leading-[22.5px] break-words md:text-base md:leading-6">
        <div className="text-[15px] box-border caret-transparent block h-full leading-[22.5px] break-words md:text-base md:leading-6">
          <div className="text-[15px] box-border caret-transparent block leading-[22.5px] break-words md:text-base md:leading-6">
            <div className="text-[15px] bg-black box-border caret-transparent leading-[22.5px] max-w-[1268px] break-words mx-auto md:text-base md:leading-6">
              <div className="relative text-[15px] box-border caret-transparent block leading-[22.5px] break-words z-[15] md:text-base md:leading-6">
                <header className="text-[15px] bg-no-repeat bg-cover border-b-lime-400 border-t-lime-400 box-border caret-transparent leading-[22.5px] break-words bg-center border-x-black/90 border-x-0 border-b border-t md:text-base md:border-l-lime-400 md:border-r-lime-400 md:leading-6 md:border-l md:border-r">
                  <div className="text-[15px] box-border caret-transparent leading-[22.5px] max-w-[1268px] break-words w-full m-auto p-4 md:text-base md:leading-6 md:px-7 md:py-[18px]">
                    <div className="text-[15px] items-center box-border caret-transparent gap-x-4 flex justify-between leading-[22.5px] max-w-[1268px] break-words gap-y-4 w-full m-auto md:text-base md:gap-x-7 md:leading-6 md:gap-y-7">
                      <h2 className="text-white text-sm font-semibold box-border caret-transparent grow leading-[normal] break-words font-karla md:text-lg">
                        <a
                          href="/null"
                          className="text-sm box-border caret-transparent inline-block break-words md:text-lg"
                        >
                          ONE APP ALL FAMILY:PLAYGROUNDS, SCHOOLS, BABYSITTERS,
                          ACTIVITIES, FOOD &amp; TOOLS
                        </a>
                      </h2>
                    </div>
                  </div>
                </header>
              </div>
              <ShortcutGrid />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
