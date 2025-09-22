import { NavigationItem } from "@/sections/Header/components/NavigationItem";

export const NavigationMenu = () => {
  return (
    <div
      role="navigation"
      className="hidden md:flex bg-transparent shadow-none box-content caret-black h-auto justify-normal z-auto py-0 md:aspect-auto md:bg-zinc-400 md:shadow-[rgba(0,0,0,0.2)_0px_3px_6px_0px] md:box-border md:caret-transparent md:h-full md:justify-center md:break-words md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:z-[1301] md:[mask-position:0%] md:bg-left-top md:py-2 md:scroll-m-0 md:scroll-p-[auto]"
    >
      <ul className="hidden md:flex box-content caret-black list-disc min-h-0 min-w-0 pl-10 md:aspect-auto md:box-border md:caret-transparent md:list-none md:min-h-[auto] md:min-w-[auto] md:break-words md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:pl-0 md:scroll-m-0 md:scroll-p-[auto]">
        <NavigationItem
          href="/"
          iconSrc="https://c.animaapp.com/mfpf3zdpNRfUXi/assets/icon-1.svg"
          text="Home"
          ariaLabel={undefined}
          hasIcon={true}
          linkVariant="text-black"
          textVariant="[align-items:normal] box-content caret-black block justify-normal min-h-0 min-w-0 w-auto mt-0 md:items-center md:aspect-auto md:box-border md:caret-transparent md:flex md:justify-center md:min-h-[auto] md:min-w-[auto] md:break-words md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:overflow-hidden md:[mask-position:0%] md:bg-left-top md:mt-2.5 md:scroll-m-0 md:scroll-p-[auto]"
        />
        <NavigationItem
          href="/maps"
          iconSrc="https://c.animaapp.com/mfpf3zdpNRfUXi/assets/icon-2.svg"
          text="Maps"
          ariaLabel={undefined}
          hasIcon={true}
          linkVariant="text-black"
          textVariant="[align-items:normal] box-content caret-black block justify-normal min-h-0 min-w-0 w-auto mt-0 md:items-center md:aspect-auto md:box-border md:caret-transparent md:flex md:justify-center md:min-h-[auto] md:min-w-[auto] md:break-words md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:overflow-hidden md:[mask-position:0%] md:bg-left-top md:mt-2.5 md:scroll-m-0 md:scroll-p-[auto]"
        />
        <NavigationItem
          href="/favorites"
          iconSrc={undefined}
          text="Favorites"
          ariaLabel={undefined}
          hasIcon={false}
          linkVariant="text-black"
          textVariant="[align-items:normal] box-content caret-black block justify-normal min-h-0 min-w-0 w-auto mt-0 md:items-center md:aspect-auto md:box-border md:caret-transparent md:flex md:justify-center md:min-h-[auto] md:min-w-[auto] md:break-words md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:overflow-hidden md:[mask-position:0%] md:bg-left-top md:mt-2.5 md:scroll-m-0 md:scroll-p-[auto]"
        />
        <NavigationItem
          ariaLabel="More options"
          hasIcon={false}
          linkVariant="[align-items:normal] box-content caret-black inline basis-auto flex-row grow-0 justify-normal min-h-0 min-w-0 md:items-center md:aspect-auto md:box-border md:caret-transparent md:flex md:basis-[0%] md:flex-col md:grow md:justify-center md:min-h-[auto] md:min-w-[auto] md:break-words md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"
          text="Navigation"
          textVariant="[align-items:normal] box-content caret-black block justify-normal min-h-0 min-w-0 w-auto mt-0 md:items-center md:aspect-auto md:box-border md:caret-transparent md:flex md:justify-center md:min-h-[auto] md:min-w-[auto] md:break-words md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:overflow-hidden md:[mask-position:0%] md:bg-left-top md:mt-2.5 md:scroll-m-0 md:scroll-p-[auto]"
        />
      </ul>
    </div>
  );
};
