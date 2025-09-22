import { CookieActions } from "@/components/CookieActions";

export const CookieDialog = () => {
  return (
    <div className="relative text-[15px] bg-white shadow-[rgba(0,0,0,0.2)_0px_11px_15px_-7px,rgba(0,0,0,0.14)_0px_24px_38px_3px,rgba(0,0,0,0.12)_0px_9px_46px_8px] box-border caret-transparent flex flex-col shrink-0 h-full leading-[22.5px] max-h-[850px] max-w-[600px] break-words w-full overflow-auto rounded-bl rounded-br rounded-tl rounded-tr md:text-base md:leading-6 before:accent-auto before:box-border before:caret-transparent before:text-black/90 before:block before:text-[15px] before:not-italic before:normal-nums before:font-normal before:h-full before:tracking-[normal] before:leading-[22.5px] before:list-outside before:list-disc before:break-words before:absolute before:text-start before:indent-[0px] before:normal-case before:visible before:w-full before:rounded-bl before:rounded-br before:rounded-tl before:rounded-tr before:border-separate before:border-2 before:border-solid before:border-transparent before:left-0 before:top-0 before:font-roboto before:md:text-base before:md:leading-6">
      <div className="text-[15px] box-border caret-transparent contents leading-[22.5px] break-words md:text-base md:leading-6">
        <div className="relative text-xl font-medium box-border caret-transparent shrink-0 tracking-[0.25px] leading-8 break-words text-center mb-px pb-[9px] px-6 font-roboto before:accent-auto before:box-border before:caret-transparent before:text-black/90 before:inline-block before:text-xl before:not-italic before:normal-nums before:font-medium before:h-10 before:tracking-[0.25px] before:leading-8 before:list-outside before:list-disc before:break-words before:text-center before:indent-[0px] before:normal-case before:visible before:w-0 before:border-separate before:font-roboto">
          <img
            src="https://c.animaapp.com/mfpf3zdpNRfUXi/assets/10.png"
            className="box-border caret-transparent max-h-[50px] max-w-full break-words"
          />
          <hr className="text-zinc-500 border-b-zinc-100 border-l-zinc-100 border-r-zinc-100 border-t-stone-300 caret-transparent h-0 break-words mt-[5px] mb-2 mx-auto" />
        </div>
        <div className="text-[15px] box-border caret-transparent block leading-[22.5px] break-words md:text-base md:leading-6">
          <div className="text-black text-base box-border caret-transparent block grow tracking-[0.5px] leading-6 max-h-[460px] break-words text-center overflow-auto px-6 py-5 font-roboto">
            <div className="text-lg font-bold box-border caret-transparent break-words mb-1">
              Your privacy is important to us
            </div>
            <div className="box-border caret-transparent break-words">
              We only use cookies for analytical and operational purposes. See
              Privacy Policy.
            </div>
            <a
              href="/privacy-policy"
              className="text-zinc-400 box-border caret-transparent break-words underline"
            >
              {" "}
              Privacy policy{" "}
            </a>
          </div>
          <CookieActions />
        </div>
      </div>
    </div>
  );
};
