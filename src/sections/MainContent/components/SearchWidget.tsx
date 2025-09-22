import { SearchForm } from "@/sections/MainContent/components/SearchForm";

export const SearchWidget = () => {
  return (
    <div className="relative text-[15px] box-border caret-transparent block leading-[22.5px] break-words md:text-base md:leading-6">
      <div className="text-[15px] box-border caret-transparent leading-[22.5px] break-words my-0.5 md:text-base md:leading-6 md:my-[5px]">
        <div className="text-[15px] box-border caret-transparent block h-full leading-[22.5px] break-words md:text-base md:leading-6">
          <div className="text-[15px] box-border caret-transparent leading-[22.5px] break-words md:text-base md:leading-6">
            <div className="text-[15px] box-border caret-transparent leading-[22.5px] max-w-full break-words w-full border overflow-hidden mx-auto border-solid border-transparent md:text-base md:leading-6">
              <SearchForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
