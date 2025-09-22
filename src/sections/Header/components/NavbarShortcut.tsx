export const NavbarShortcut = () => {
  return (
    <div className="relative text-[15px] items-center box-border caret-transparent flex justify-end leading-[22.5px] break-words z-[1] -ml-3 pr-1 md:text-base md:leading-6 md:pr-7">
      <div className="text-[15px] items-center box-border caret-transparent flex justify-center leading-[22.5px] break-words md:text-base md:leading-6">
        <div className="text-[15px] box-border caret-transparent block leading-[22.5px] break-words md:text-base md:leading-6">
          <a
            aria-label="Español"
            href="/espanol"
            className="relative text-blue-700 text-[15px] items-center box-border caret-transparent flex h-12 justify-center leading-[22.5px] min-w-12 break-words w-12 md:text-base md:leading-6"
          >
            <i className="text-[15px] italic bg-[url('https://back.ww-cdn.com/apiv3/cdn/3916260/apiv3/icons/color/49992770.png?v=1758199452')] bg-no-repeat bg-cover box-border caret-transparent block h-8 leading-[15px] break-words text-center w-8 bg-center md:text-base md:leading-4"></i>
          </a>
        </div>
      </div>
    </div>
  );
};
