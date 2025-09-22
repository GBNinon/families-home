export type ToolsCarouselPaneProps = {
  href: string;
  title: string;
  subtitle: string;
  buttonText: string;
  imageUrl: string;
  imageAlt: string;
};

export const ToolsCarouselPane = (props: ToolsCarouselPaneProps) => {
  return (
    <div className="relative text-[15px] box-border caret-transparent block grow shrink-0 h-full leading-[22.5px] min-h-full break-words w-[335px] overflow-hidden md:text-base md:leading-6 md:w-[1240px]">
      <div className="relative text-[15px] box-border caret-transparent flex flex-col h-full leading-[22.5px] min-h-full break-words w-full overflow-hidden md:text-base md:leading-6">
        <div className="text-[15px] box-border caret-transparent flex flex-col h-full leading-[22.5px] break-words md:text-base md:leading-6">
          <div className="relative text-[15px] bg-no-repeat bg-cover box-border caret-transparent basis-[0%] grow leading-[22.5px] break-words overflow-hidden bg-center md:text-base md:leading-6">
            <div className="absolute text-[15px] bg-zinc-50 box-border caret-transparent block h-full leading-[22.5px] break-words w-full left-0 top-0 md:text-base md:leading-6">
              <div className="relative text-[15px] box-border caret-transparent h-full leading-[22.5px] break-words w-full md:text-base md:leading-6">
                <div className="absolute text-[15px] box-border caret-transparent h-full leading-[22.5px] break-words w-full z-[5] overflow-hidden top-0 md:text-base md:leading-6">
                  <div className="text-[15px] box-border caret-transparent h-full leading-[22.5px] break-words w-full md:text-base md:leading-6">
                    <picture className="text-[15px] box-border caret-transparent leading-[22.5px] break-words md:text-base md:leading-6">
                      <img
                        alt={props.imageAlt}
                        sizes=""
                        src={props.imageUrl}
                        className="text-[15px] box-border caret-transparent h-full leading-[22.5px] max-w-full object-cover break-words w-full md:text-base md:leading-6"
                      />
                    </picture>
                  </div>
                </div>
                <div className="relative text-[15px] box-border caret-transparent h-full leading-[22.5px] break-words w-full z-[7] md:text-base md:leading-6">
                  <div className="absolute text-[15px] items-center bg-[linear-gradient(to_top,rgba(204,149,192,0.6),rgba(219,212,180,0.6),rgba(122,161,210,0.6))] bg-repeat-x box-border caret-transparent flex flex-col h-full justify-center leading-[22.5px] break-words text-center w-full px-[10%] left-0 top-0 md:text-base md:leading-6 md:px-32">
                    <a
                      href={props.href}
                      className="relative text-blue-700 text-[15px] items-center box-border caret-transparent flex flex-col justify-center leading-[22.5px] min-h-[40%] min-w-[40%] break-words left-0 top-0 md:text-base md:leading-6"
                    >
                      <h3 
                        className="text-black text-[19px] font-semibold box-border caret-transparent flow-root leading-[1.2] max-w-full break-words text-ellipsis overflow-hidden font-karla md:text-[33px] md:leading-[39.6px] md:max-w-[800px]" 
                        style={{
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          display: '-webkit-box',
                          WebkitBoxOrient: 'vertical',
                          WebkitLineClamp: 1,
                          fontWeight: 600,
                          fontSize: '19px'
                        }}
                      >
                        {props.title}
                      </h3>
                      <h4 
                        className="text-black text-[19px] box-border caret-transparent flow-root leading-[1.2] max-w-full break-words text-ellipsis overflow-hidden my-[7px] font-karla md:text-[23px] md:leading-[27.6px] md:max-w-[800px] md:mt-[16.53px] md:mb-[13.224px]" 
                        style={{
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          display: '-webkit-box',
                          WebkitBoxOrient: 'vertical',
                          WebkitLineClamp: 1,
                          fontWeight: 400,
                          fontSize: '19px'
                        }}
                      >
                        {props.subtitle}
                      </h4>
                      <button className="text-black text-[15px] bg-transparent caret-transparent block h-12 leading-[17.25px] min-w-[180px] break-words mt-3 p-0 md:text-base md:leading-[18.4px] md:mt-6">
                        <div 
                          className="relative text-[#0A0A0A] text-[15px] box-border caret-transparent h-full leading-[17.25px] break-words w-full border overflow-hidden px-4 rounded-[1000em] border-solid border-transparent md:text-base md:leading-[18.4px] md:rounded-[16000px]" 
                          style={{
                            backgroundColor: '#B597C1',
                            border: '1px solid transparent',
                            color: '#0A0A0A'
                          }}
                        >
                          <div className="text-[15px] items-center box-border caret-transparent flex h-full justify-center leading-[17.25px] break-words md:text-base md:leading-[18.4px]">
                            <span 
                              className="text-[18px] box-border caret-transparent block leading-[normal] break-words uppercase font-roboto" 
                              style={{
                                color: '#0A0A0A',
                                fontSize: '18px'
                              }}
                            >
                              {props.buttonText}
                            </span>
                          </div>
                        </div>
                      </button>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
