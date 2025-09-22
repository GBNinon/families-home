import { Navbar } from "@/sections/Header/components/Navbar";
import { Navigation } from "@/sections/Header/components/Navigation";

export const Header = () => {
  return (
    <div className="relative text-[15px] box-border caret-transparent block leading-[22.5px] break-words z-[1040] md:text-base md:leading-6">
      <Navbar />
      <Navigation />
    </div>
  );
};
