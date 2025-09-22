export type ShortcutItemProps = {
  href: string;
  iconSrc: string;
  text: string;
  className?: string;
};

export const ShortcutItem = (props: ShortcutItemProps) => {
  return (
    <a
      href={props.href}
      className={`text-blue-700 text-[15px] items-center bg-black shadow-[rgba(0,0,0,0.2)_0px_3px_6px_0px] box-border caret-transparent gap-x-2 flex flex-col col-end-[span_1] justify-center leading-[22.5px] break-words gap-y-2 text-center p-4 rounded-xl md:text-base md:gap-x-3.5 md:col-end-[span_2] md:leading-6 md:gap-y-3.5 md:p-7 ${props.className || ""}`}
    >
      <i className="text-4xl italic bg-no-repeat bg-contain box-border caret-transparent block fill-white h-9 leading-9 break-words w-9 bg-center md:text-[44px] md:h-11 md:leading-[44px] md:w-11">
        <img
          src={props.iconSrc}
          alt="Icon"
          className="text-4xl box-border caret-transparent h-9 leading-9 w-9 md:text-[44px] md:h-11 md:leading-[44px] md:w-11"
        />
      </i>
      <p className="text-white text-[15px] box-border caret-transparent flow-root leading-[18px] max-w-full break-words text-ellipsis overflow-hidden font-karla md:text-[19px] md:leading-[22.8px]">
        {props.text}
      </p>
    </a>
  );
};
