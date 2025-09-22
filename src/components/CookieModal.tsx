import { CookieDialog } from "@/components/CookieDialog";

export const CookieModal = () => {
  return (
    <div className="fixed text-[15px] box-border caret-transparent h-full leading-[22.5px] break-words w-full z-[1410] left-0 top-0 md:text-base md:leading-6">
      <div className="absolute text-[15px] bg-black/70 box-border caret-transparent leading-[22.5px] break-words z-[1000] inset-0 md:text-base md:leading-6"></div>
      <div className="absolute text-[15px] items-center box-border caret-transparent flex h-full justify-center leading-[22.5px] break-words w-full z-[1000] left-0 top-0 md:text-base md:leading-6">
        <div className="text-[15px] box-border caret-transparent flex leading-[22.5px] max-h-[850px] max-w-[337.5px] break-words z-[1000] md:text-base md:leading-6 md:max-w-6xl">
          <div
            role="dialog"
            className="text-[15px] box-border caret-transparent block h-full leading-[22.5px] max-h-[850px] max-w-[600px] break-words w-full pt-4 md:text-base md:leading-6"
          >
            <div className="text-[15px] items-center box-border caret-transparent flex h-full justify-around leading-[22.5px] max-h-[850px] max-w-[600px] break-words md:text-base md:leading-6">
              <CookieDialog />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
