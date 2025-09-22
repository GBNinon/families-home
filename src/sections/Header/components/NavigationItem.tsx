export type NavigationItemProps = {
  href?: string;
  iconSrc?: string;
  text: string;
  ariaLabel?: string;
  hasIcon: boolean;
  linkVariant: string;
  textVariant: string;
};

export const NavigationItem = (props: NavigationItemProps) => {
  return (
    <li className="hidden md:flex box-content caret-black list-item shrink min-h-0 min-w-0 text-left rounded-none md:aspect-auto md:box-border md:caret-transparent md:shrink-0 md:min-h-[auto] md:min-w-[auto] md:break-words md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:overflow-hidden md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-[16000px]">
      <div className="md:aspect-auto md:bg-no-repeat md:bg-cover md:box-border md:caret-transparent md:flex md:flex-col md:justify-center md:min-h-[auto] md:min-w-[auto] md:break-words md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:text-center md:decoration-auto md:underline-offset-auto md:w-[158px] md:[mask-position:0%] md:bg-center md:scroll-m-0 md:scroll-p-[auto]">
        <a
          href={props.href}
          className={`[align-items:normal] box-content caret-black inline basis-auto flex-row grow-0 justify-normal min-h-0 min-w-0 md:items-center md:aspect-auto md:box-border md:caret-transparent md:flex md:basis-[0%] md:flex-col md:grow md:justify-center md:min-h-[auto] md:min-w-[auto] md:break-words md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] ${props.linkVariant}`}
          aria-label={props.ariaLabel}
        >
          <div className="text-black text-base bg-repeat bg-auto box-content caret-black block leading-[normal] min-h-0 min-w-0 md:text-white md:text-3xl md:aspect-auto md:bg-no-repeat md:bg-cover md:box-border md:caret-transparent md:flex md:min-h-[auto] md:min-w-[auto] md:break-words md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-center md:scroll-m-0 md:scroll-p-[auto] fill-black h-auto w-auto md:fill-white md:h-[30px] md:leading-[30px] md:w-[30px]">
            {props.hasIcon && props.iconSrc && (
              <img
                src={props.iconSrc}
                alt="Icon"
                className="box-content caret-black h-auto align-middle w-auto md:aspect-auto md:box-border md:caret-transparent md:h-[30px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-[30px] md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"
              />
            )}
          </div>
          {props.textVariant ===
          "[align-items:normal] box-content caret-black block justify-normal min-h-0 min-w-0 w-auto mt-0 md:items-center md:aspect-auto md:box-border md:caret-transparent md:flex md:justify-center md:min-h-[auto] md:min-w-[auto] md:break-words md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:overflow-hidden md:[mask-position:0%] md:bg-left-top md:mt-2.5 md:scroll-m-0 md:scroll-p-[auto]" ? (
            <div className="[align-items:normal] box-content caret-black block justify-normal min-h-0 min-w-0 w-auto mt-0 md:items-center md:aspect-auto md:box-border md:caret-transparent md:flex md:justify-center md:min-h-[auto] md:min-w-[auto] md:break-words md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:overflow-hidden md:[mask-position:0%] md:bg-left-top md:mt-2.5 md:scroll-m-0 md:scroll-p-[auto]">
              <span className="text-black text-base box-content caret-black inline leading-[normal] min-h-0 min-w-0 text-clip mx-0 px-0 font-times md:text-white md:text-lg md:aspect-auto md:box-border md:caret-transparent md:flow-root md:ml-[-1.8px] md:mr-[-1.8px] md:min-h-[auto] md:min-w-[auto] md:break-words md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:text-ellipsis md:underline-offset-auto md:overflow-hidden md:[mask-position:0%] md:bg-left-top md:px-[1.8px] md:scroll-m-0 md:scroll-p-[auto] md:font-karla">
                {props.text}
              </span>
            </div>
          ) : (
            <span className="text-black text-base box-content caret-black inline leading-[normal] min-h-0 min-w-0 text-clip w-auto mt-0 font-times md:text-white md:text-lg md:aspect-auto md:box-border md:caret-transparent md:flow-root md:min-h-[auto] md:min-w-[auto] md:break-words md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:text-ellipsis md:underline-offset-auto md:w-full md:overflow-hidden md:[mask-position:0%] md:bg-left-top md:mt-2.5 md:scroll-m-0 md:scroll-p-[auto] md:font-karla">
              {props.text}
            </span>
          )}
        </a>
      </div>
    </li>
  );
};
