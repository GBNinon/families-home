export type CarouselPaneProps = {
  imageUrl: string;
  imageAlt: string;
  imageSizes: string;
  linkHref: string;
  title: string;
  subtitle: string;
};

export const CarouselPane = (props: CarouselPaneProps) => {
  return (
    <div className="relative w-full h-full flex-shrink-0">
      <a href={props.linkHref} className="block w-full h-full">
        <img
          alt={props.imageAlt}
          sizes={props.imageSizes}
          src={props.imageUrl}
          className="w-full h-full object-cover"
        />
        {/* Monte Carlo gradient effect - blue to pink overlay */}
        <div 
          className="absolute inset-0" 
          style={{
            background: 'linear-gradient(to bottom, rgba(135, 206, 235, 0.4) 0%, rgba(255, 182, 193, 0.4) 100%)'
          }}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8">
          <h3 
            className="text-[20px] font-bold mb-1 font-karla md:text-2xl" 
            style={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitBoxOrient: 'vertical',
              WebkitLineClamp: 1,
              color: '#000000',
              fontWeight: 700,
              fontSize: '20px',
              lineHeight: 1.2,
              textAlign: 'center'
            }}
          >
            {props.title}
          </h3>
          <h4 
            className="text-[19px] opacity-90 font-karla md:text-base" 
            style={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitBoxOrient: 'vertical',
              WebkitLineClamp: 1,
              color: '#000000',
              fontWeight: 400,
              fontSize: '19px',
              lineHeight: 1.2,
              textAlign: 'center'
            }}
          >
            {props.subtitle}
          </h4>
        </div>
      </a>
    </div>
  );
};
