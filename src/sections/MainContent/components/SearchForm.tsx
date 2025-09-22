export const SearchForm = () => {
  return (
    <div className="text-[15px] bg-white box-border caret-transparent flex leading-[22.5px] max-w-full break-words mx-auto px-[18.75px] py-[11px] md:text-base md:leading-6 md:max-w-[1268px] md:p-[18px]">
      <div className="text-[15px] box-border caret-transparent block grow shrink-0 leading-[22.5px] break-words md:text-base md:leading-6">
        <form className="text-[15px] box-border caret-transparent leading-[22.5px] break-words md:text-base md:leading-6">
          <div className="text-[15px] box-border caret-transparent block leading-[normal] break-words mb-1 md:text-base">
            <div className="text-[15px] box-border caret-transparent break-words md:text-base">
              <label className="text-stone-500 text-sm box-border caret-transparent block break-words md:text-[15px]">
                <span className="text-sm box-border caret-transparent block max-w-full break-words text-ellipsis overflow-hidden md:text-[15px]"></span>
              </label>
              <div className="relative text-[15px] box-border caret-transparent flex flex-col h-14 justify-center min-h-14 break-words px-4 md:text-base">
                <div className="text-[15px] items-center box-border caret-transparent flex break-words z-[1] md:text-base">
                  <div className="text-zinc-500 text-base box-border caret-transparent h-6 break-words w-6 mr-3 md:text-[19px]">
                    <button
                      aria-label="Search text"
                      className="text-2xl bg-transparent bg-no-repeat bg-contain caret-transparent fill-zinc-500 h-6 break-words text-center w-6 bg-center p-0"
                    >
                      <img
                        src="https://c.animaapp.com/mfpf3zdpNRfUXi/assets/icon-3.svg"
                        alt="Icon"
                        className="box-border caret-transparent h-6 w-6"
                      />
                    </button>
                  </div>
                  <div className="relative text-zinc-500 text-base box-border caret-transparent basis-[0%] grow break-words md:text-[19px]">
                    <input
                      type="text"
                      placeholder="Search"
                      aria-label="Search text"
                      value=""
                      className="text-base bg-transparent caret-transparent max-w-full break-words w-full p-0 md:text-[19px]"
                    />
                  </div>
                </div>
                <div className="absolute text-[15px] bg-white bg-no-repeat bg-size-[100%] box-border caret-transparent h-full break-words w-full border border-stone-300 bg-[position:50%_top] rounded-bl rounded-br rounded-tl rounded-tr border-solid inset-0 md:text-base"></div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
