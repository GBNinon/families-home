import { Home, MapPin, Star, MoreHorizontal } from "lucide-react";

export const FloatingNavigation = () => {
  return (
    <div className="fixed bottom-4 left-4 right-4 z-50">
      {/* Floating Navigation Bar */}
      <div className="rounded-full px-6 py-3 shadow-lg" style={{ backgroundColor: '#B597C1', boxShadow: '0px 3px 6px rgba(0, 0, 0, 0.2)' }}>
        <div className="flex items-center justify-around">
          <a href="/" className="flex flex-col items-center space-y-1 font-karla">
            <svg className="w-5 h-5" viewBox="0 0 260 260" fill="#FFFFFF">
              <path d="M130 32.5l-84.5 135.417 18.417 11.483 11.917-19.067v67.167h43.333v-54.167h21.667v54.167h43.333v-67.275l11.917 19.175 18.417-11.483-84.5-135.417zM140.833 151.667h-21.667v-21.667h21.667v21.667z"/>
            </svg>
            <span className="text-xs font-medium" style={{ color: '#000000', fontSize: '14px' }}>Home</span>
          </a>
          <a href="/maps" className="flex flex-col items-center space-y-1 font-karla">
            <svg className="w-5 h-5" viewBox="0 0 260 260" fill="#FFFFFF">
              <path d="M54.167 216.667h151.667v21.667h-151.667v-21.667zM130 75.833c-11.917 0-21.667 9.75-21.667 21.667s9.75 21.667 21.667 21.667c11.966 0 21.667-9.7 21.667-21.667s-9.7-21.667-21.667-21.667v0zM130 21.667c35.425 0 75.833 26.65 75.833 77.458 0 33.8-25.242 69.442-75.833 106.708-50.592-37.267-75.833-72.908-75.833-106.708 0-50.808 40.408-77.458 75.833-77.458z"/>
            </svg>
            <span className="text-xs font-medium" style={{ color: '#FFFFFF', fontSize: '14px' }}>Maps</span>
          </a>
          <a href="/favorites" className="flex flex-col items-center space-y-1 font-karla">
            <Star className="w-5 h-5" fill="#FFFFFF" color="#FFFFFF" />
            <span className="text-xs font-medium" style={{ color: '#FFFFFF', fontSize: '14px' }}>Favorites</span>
          </a>
          <a href="#" className="flex flex-col items-center space-y-1 font-karla">
            <MoreHorizontal className="w-5 h-5" color="#FFFFFF" />
            <span className="text-xs font-medium" style={{ color: '#FFFFFF', fontSize: '14px' }}>Navigation</span>
          </a>
        </div>
      </div>
    </div>
  );
};
