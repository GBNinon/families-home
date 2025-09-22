import { NavbarLogo } from "@/sections/Header/components/NavbarLogo";
import { NavbarShortcut } from "@/sections/Header/components/NavbarShortcut";

export const Navbar = () => {
  return (
    <div className="text-[15px] box-border caret-transparent block leading-[22.5px] break-words overflow-hidden md:text-base md:leading-6">
      <div className="relative text-[15px] bg-white box-border caret-transparent h-14 leading-[22.5px] break-words z-[1050] overflow-hidden md:text-base md:h-16 md:leading-6">
        <div className="text-[15px] border-b-lime-400 box-border caret-transparent block h-full leading-[22.5px] break-words border-t-black/90 border-x-black/90 border-b md:text-base md:leading-6">
          <div className="relative text-[15px] box-border caret-transparent h-full leading-[22.5px] break-words w-full md:text-base md:leading-6">
            <div className="absolute text-[15px] box-border caret-transparent h-full leading-[22.5px] break-words w-full z-[5] overflow-hidden top-0 md:text-base md:leading-6">
              <div className="text-[15px] box-border caret-transparent h-full leading-[22.5px] break-words w-full md:text-base md:leading-6">
                <picture className="text-[15px] box-border caret-transparent leading-[22.5px] break-words md:text-base md:leading-6">
                  <img
                    alt=""
                    sizes=""
                    src="https://c.animaapp.com/mfpf3zdpNRfUXi/assets/transparent.png"
                    className="text-[15px] box-border caret-transparent h-full leading-[22.5px] max-w-full object-cover break-words w-full md:text-base md:leading-6"
                  />
                </picture>
              </div>
            </div>
            <div className="relative text-[15px] box-border caret-transparent h-full leading-[22.5px] break-words w-full z-[7] md:text-base md:leading-6">
              <div className="relative text-[15px] items-center box-border caret-transparent flex h-full justify-between leading-[22.5px] break-words md:text-base md:leading-6">
                <div className="text-[15px] items-center box-border caret-transparent flex leading-[22.5px] break-words z-[1] md:text-base md:leading-6"></div>
                <NavbarLogo />
                <NavbarShortcut />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
