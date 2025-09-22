export type GridCellProps = {
  variant: string;
  imageUrl: string;
  href: string;
  title: string;
  subtitle: string;
};

export const GridCell = (props: GridCellProps) => {
  return (
    <div
      className={`text-[15px] box-border caret-transparent block leading-[22.5px] break-words w-6/12 md:text-base md:leading-6 ${props.variant}`}
    >
      <div className="relative text-[15px] bg-no-repeat bg-cover box-border caret-transparent h-0 leading-[22.5px] break-words overflow-hidden bg-center pb-[100%] rounded-xl md:text-base md:leading-6">
        <div className="absolute text-[15px] box-border caret-transparent block h-full leading-[22.5px] break-words w-full left-0 top-0 md:text-base md:leading-6">
          <div className="relative text-[15px] box-border caret-transparent h-full leading-[22.5px] break-words w-full md:text-base md:leading-6">
            <div className="absolute text-[15px] box-border caret-transparent h-full leading-[22.5px] break-words w-full z-[5] overflow-hidden top-0 md:text-base md:leading-6">
              <div className="text-[15px] box-border caret-transparent h-full leading-[22.5px] break-words w-full md:text-base md:leading-6">
                <picture className="text-[15px] box-border caret-transparent leading-[22.5px] break-words md:text-base md:leading-6">
                  <img
                    alt=""
                    sizes=""
                    src={props.imageUrl}
                    className="text-[15px] box-border caret-transparent h-full leading-[22.5px] max-w-full object-cover break-words w-full md:text-base md:leading-6"
                  />
                </picture>
              </div>
            </div>
            <div className="relative text-[15px] box-border caret-transparent h-full leading-[22.5px] break-words w-full z-[7] md:text-base md:leading-6">
              <div className="absolute text-[15px] items-center bg-[radial-gradient(circle,rgba(204,149,192,0.6),rgba(219,212,180,0.6),rgba(122,161,210,0.6))] bg-repeat-x box-border caret-transparent flex flex-col h-full justify-center leading-[22.5px] break-words text-center w-full px-7 left-0 top-0 md:text-base md:leading-6 md:px-[29px]">
                <a
                  href={props.href}
                  className="absolute text-blue-700 text-[15px] items-center box-border caret-transparent flex flex-col h-full justify-center leading-[22.5px] break-words w-full px-7 left-0 top-0 md:text-base md:leading-6 md:px-[29px]"
                >
                  <h3 
                    className="text-black text-[19px] box-border caret-transparent flow-root leading-[1.2] break-words text-ellipsis overflow-hidden font-karla md:text-[35px] md:leading-[42px]" 
                    style={{
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      display: '-webkit-box',
                      WebkitBoxOrient: 'vertical',
                      WebkitLineClamp: 2,
                      fontWeight: 400,
                      fontSize: '19px'
                    }}
                  >
                    {props.title}
                  </h3>
                  <h4 
                    className="text-black text-[20px] font-semibold box-border caret-transparent flow-root leading-[1.2] break-words text-ellipsis overflow-hidden my-[7px] font-karla md:text-2xl md:leading-[28.8px] md:mt-[16.53px] md:mb-[13.224px]" 
                    style={{
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      display: '-webkit-box',
                      WebkitBoxOrient: 'vertical',
                      WebkitLineClamp: 1,
                      fontWeight: 600,
                      fontSize: '20px'
                    }}
                  >
                    {props.subtitle}
                  </h4>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
