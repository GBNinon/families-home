import { Heart, MapPin, Plus, Minus } from "lucide-react";
import { APP_CONFIG } from '@/config/app.config';

export const MapSection = () => {
  const mapButtons = APP_CONFIG.content.mapButtons;
  const exploreButtons = APP_CONFIG.content.exploreButtons;
  
  return (
    <div className="space-y-4">
      {/* Map Buttons */}
      <div className="grid grid-cols-2 gap-3">
        {mapButtons.map((button, index) => (
          <a 
            key={index}
            href={button.url}
            className="bg-black text-white p-4 rounded-xl flex flex-col items-center justify-center space-y-2 h-20 hover:bg-gray-800 transition-colors"
          >
            <Heart className="w-6 h-6 fill-white" />
            <span className="text-sm font-medium">{button.title}</span>
          </a>
        ))}
      </div>

      {/* Interactive Map */}
      <div className="relative h-80 bg-blue-200 rounded-xl overflow-hidden">
        <img
          src={APP_CONFIG.images.map}
          alt="Ibiza Map"
          className="w-full h-full object-cover"
        />
        
        {/* Map Pins */}
        <div className="absolute top-20 left-16">
          <MapPin className="w-6 h-6 text-red-500 fill-red-500 drop-shadow-lg" />
        </div>
        <div className="absolute top-32 right-20">
          <MapPin className="w-6 h-6 text-red-500 fill-red-500 drop-shadow-lg" />
        </div>
        <div className="absolute bottom-24 left-12">
          <MapPin className="w-6 h-6 text-red-500 fill-red-500 drop-shadow-lg" />
        </div>
        <div className="absolute bottom-16 right-16">
          <MapPin className="w-6 h-6 text-red-500 fill-red-500 drop-shadow-lg" />
        </div>

        {/* Map Controls */}
        <div className="absolute bottom-4 right-4 flex flex-col space-y-2">
          <button className="bg-white rounded-full p-2 shadow-lg hover:bg-gray-50 transition-colors">
            <Plus className="w-4 h-4" />
          </button>
          <button className="bg-white rounded-full p-2 shadow-lg hover:bg-gray-50 transition-colors">
            <Minus className="w-4 h-4" />
          </button>
        </div>

        {/* Google Maps Attribution */}
        <div className="absolute bottom-2 left-2 text-xs text-gray-600 bg-white px-2 py-1 rounded">
          Google
        </div>
      </div>

      {/* Bottom CTA Section */}
      <div className="bg-black text-white p-4 rounded-xl">
        <p className="text-sm font-medium mb-4 text-center">
          ONE APP ALL FAMILY: PLAYGROUNDS, SCHOOLS, BABYSITTERS, ACTIVITIES, FOOD & TOOLS
        </p>
        <div className="grid grid-cols-2 gap-3">
          {exploreButtons.map((button, index) => (
            <a 
              key={index}
              href={button.url}
              className="bg-gray-800 border border-blue-400 text-white p-4 rounded-xl flex flex-col items-center justify-center space-y-2 hover:bg-gray-700 transition-colors"
            >
              <Heart className="w-8 h-8 fill-pink-400 text-pink-400" />
              <span className="text-lg font-semibold">{button.title}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};
