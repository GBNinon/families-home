export const GridSection = () => {
  return (
    <div className="grid grid-cols-2 gap-3">
      {/* All Best Family Food SPOTS */}
      <a 
        href="/eatmaps"
        className="relative h-32 rounded-xl overflow-hidden block bg-gradient-to-br from-blue-200 via-blue-300 to-purple-300"
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
          <h3 className="font-semibold text-gray-800 text-sm mb-1">All Best</h3>
          <h3 className="font-semibold text-gray-800 text-sm mb-1">Family Food</h3>
          <p className="text-lg font-bold text-gray-900 mb-2">SPOTS</p>
          {/* Food Icon */}
          <div className="w-8 h-8 opacity-60">
            <svg viewBox="0 0 24 24" fill="none" className="w-full h-full text-gray-700">
              <path d="M8.5 8.5C8.5 9.6 7.6 10.5 6.5 10.5S4.5 9.6 4.5 8.5 5.4 6.5 6.5 6.5 8.5 7.4 8.5 8.5Z" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" strokeWidth="1.5"/>
              <circle cx="17.5" cy="15.5" r="2.5" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
          </div>
        </div>
      </a>
      
      {/* Top 100 Family Plans ACTIVITIES */}
      <a 
        href="/plans"
        className="relative h-32 rounded-xl overflow-hidden block bg-gradient-to-br from-yellow-200 via-orange-200 to-orange-300"
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
          <h3 className="font-semibold text-gray-800 text-sm mb-1">Top 100</h3>
          <h3 className="font-semibold text-gray-800 text-sm mb-1">Family Plans</h3>
          <p className="text-lg font-bold text-gray-900 mb-2">ACTIVITIES</p>
          {/* Activities Icon */}
          <div className="w-8 h-8 opacity-60">
            <svg viewBox="0 0 24 24" fill="none" className="w-full h-full text-gray-700">
              <path d="M16 7C16 9.2 14.2 11 12 11S8 9.2 8 7 9.8 3 12 3 16 4.8 16 7Z" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M12 14C8.7 14 6 16.7 6 20H18C18 16.7 15.3 14 12 14Z" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M6 20C6 18.3 4.7 17 3 17S0 18.3 0 20" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M18 20C18 18.3 19.3 17 21 17S24 18.3 24 20" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
          </div>
        </div>
      </a>
    </div>
  );
};
