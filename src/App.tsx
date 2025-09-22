import { Header } from "@/sections/Header";
import { MainContent } from "@/sections/MainContent";
import { FloatingNavigation } from "@/components/FloatingNavigation";
import { InstallPrompt } from "@/components/InstallPrompt";

export const App = () => {
  return (
    <div className="text-black/90 text-[15px] not-italic normal-nums font-normal accent-auto bg-white box-border caret-transparent block min-h-screen tracking-[normal] leading-[22.5px] list-outside list-disc break-words text-start indent-[0px] normal-case visible w-screen overflow-x-hidden border-separate font-karla md:text-base md:leading-6">
      <div className="text-[15px] bg-white box-border caret-transparent leading-[22.5px] break-words md:text-base md:leading-6">
        <div className="fixed text-[15px] box-border caret-transparent block leading-[22.5px] break-words z-0 inset-0 md:text-base md:leading-6"></div>
        <div className="text-[15px] box-border caret-transparent leading-[22.5px] break-words md:text-base md:leading-6">
          <div className="text-[15px] box-border caret-transparent leading-[22.5px] break-words md:text-base md:leading-6">
            <div className="text-[15px] box-border caret-transparent leading-[22.5px] break-words md:text-base md:leading-6">
              <div className="static text-[15px] box-border caret-transparent block h-full leading-[22.5px] break-words z-[1] md:relative md:text-base md:leading-6">
                <div className="static text-[15px] box-border caret-transparent block h-full leading-[22.5px] break-words z-[1] md:relative md:text-base md:leading-6">
                  <div className="relative text-[15px] box-border caret-transparent h-full leading-[22.5px] break-words w-full md:text-base md:leading-6">
                    <div className="text-[15px] box-border caret-transparent leading-[22.5px] break-words md:text-base md:leading-6"></div>
                    <div className="text-[15px] box-border caret-transparent leading-[22.5px] break-words md:text-base md:leading-6">
                      <div className="text-[15px] box-border caret-transparent leading-[22.5px] break-words md:text-base md:leading-6">
                        <div className="static text-[15px] box-border caret-transparent block h-full leading-[22.5px] break-words z-[1] md:relative md:text-base md:leading-6">
                          <div className="static text-[15px] box-border caret-transparent block h-full leading-[22.5px] break-words z-[1] md:relative md:text-base md:leading-6">
                            <div className="text-[15px] bg-white box-border caret-transparent flex flex-col leading-[22.5px] min-h-screen break-words pb-[93px] md:text-base md:leading-6 md:pb-0">
                              <div className="fixed text-[15px] box-border caret-transparent block leading-[22.5px] break-words z-0 inset-0 md:text-base md:leading-6"></div>
                              <Header />
                              <MainContent />
                              <FloatingNavigation />
                              <InstallPrompt />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="text-[15px] box-border caret-transparent leading-[22.5px] break-words md:text-base md:leading-6"></div>
      </div>
    </div>
  );
};
