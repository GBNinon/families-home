export type ShortcutGridItemProps = {
  href: string;
  text: string;
  variant: string;
};

export const ShortcutGridItem = (props: ShortcutGridItemProps) => {
  return (
    <a
      href={props.href}
      className={`text-blue-700 text-[15px] items-center bg-black shadow-[rgba(0,0,0,0.2)_0px_3px_6px_0px] box-border caret-transparent gap-x-2 flex flex-col col-end-[span_1] justify-center leading-[22.5px] break-words gap-y-2 text-center border border-sky-300 p-4 rounded-xl border-solid md:text-base md:gap-x-3.5 md:col-end-[span_2] md:leading-6 md:gap-y-3.5 md:p-7 ${props.variant}`}
    >
      <i className="text-4xl italic bg-no-repeat bg-contain box-border caret-transparent block fill-pink-300 h-9 leading-9 break-words w-9 bg-center md:text-[44px] md:h-11 md:leading-[44px] md:w-11">
        <img
          src="https://c.animaapp.com/mfpf3zdpNRfUXi/assets/icon-6.svg"
          alt="Icon"
          className="text-4xl box-border caret-transparent h-9 leading-9 w-9 md:text-[44px] md:h-11 md:leading-[44px] md:w-11"
        />
      </i>
      <p 
        className="text-white text-[22px] font-semibold box-border caret-transparent flow-root leading-[26.4px] max-w-full break-words text-ellipsis overflow-hidden font-karla md:text-[26px] md:leading-[31.2px]"
        style={{
          fontSize: '22px',
          fontWeight: 600
        }}
      >
        {props.text}
      </p>
    </a>
  );
};
