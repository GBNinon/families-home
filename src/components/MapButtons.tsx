export const MapButtons = () => {
  return (
    <div className="px-4 mb-4">
      <div className="grid grid-cols-2 gap-3">
        <a 
          href="/eatmaps"
          className="bg-black text-white p-4 rounded-xl flex flex-col items-center justify-center space-y-2 h-20 hover:bg-gray-800 transition-colors"
        >
          {/* Location Pin with Plus Icon - matching your screenshot */}
          <div className="relative">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-white">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" fill="currentColor"/>
              <circle cx="12" cy="10" r="4" fill="black"/>
              <path d="M12 7v6M9 10h6" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="text-[15px] font-normal font-karla text-white" style={{ fontSize: '15px', fontWeight: 400 }}>Eat Map</span>
        </a>
        
        <a 
          href="/map-spots"
          className="bg-black text-white p-4 rounded-xl flex flex-col items-center justify-center space-y-2 h-20 hover:bg-gray-800 transition-colors"
        >
          {/* Location Pin with X Icon - matching your screenshot */}
          <div className="relative">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-white">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" fill="currentColor"/>
              <circle cx="12" cy="10" r="4" fill="black"/>
              <path d="M9 9l6 2M15 9l-6 2" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="text-[15px] font-normal font-karla text-white" style={{ fontSize: '15px', fontWeight: 400 }}>Play Map</span>
        </a>
      </div>
    </div>
  );
};
