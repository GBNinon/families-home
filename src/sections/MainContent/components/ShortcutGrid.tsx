import { ShortcutGridItem } from "@/sections/MainContent/components/ShortcutGridItem";

export const ShortcutGrid = () => {
  return (
    <div className="text-[15px] box-border caret-transparent gap-x-4 grid grid-cols-[repeat(2,minmax(0px,1fr))] leading-[22.5px] max-w-[1268px] break-words gap-y-4 mx-auto p-4 md:text-base md:gap-x-7 md:grid-cols-[repeat(6,minmax(0px,1fr))] md:leading-6 md:gap-y-7 md:p-7">
      <ShortcutGridItem
        href="/english"
        text="Explore more..."
        variant="col-start-1 md:col-start-2"
      />
      <ShortcutGridItem href="/espanol" text="Explora más..." variant="" />
    </div>
  );
};
