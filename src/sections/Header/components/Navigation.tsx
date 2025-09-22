import { NavigationMenu } from "@/sections/Header/components/NavigationMenu";

export const Navigation = () => {
  return (
    <div className="hidden md:block text-[15px] box-border caret-transparent leading-[22.5px] break-words w-full z-[1040] md:text-base md:leading-6">
      <div className="text-[15px] box-border caret-transparent leading-[22.5px] break-words md:text-base md:leading-6">
        <div className="md:relative md:text-base md:aspect-auto md:box-border md:caret-transparent md:block md:shrink-0 md:h-[88px] md:leading-6 md:break-words md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:z-[1301] md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
          <NavigationMenu />
        </div>
      </div>
    </div>
  );
};
