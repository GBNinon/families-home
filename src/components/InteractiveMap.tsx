import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom playground icon
const playgroundIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

interface Playground {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  description?: string;
  type?: string;
}

// Component to handle map events and controls
const MapController = ({ playgrounds }: { playgrounds: Playground[] }) => {
  const map = useMap();

  useEffect(() => {
    if (playgrounds.length > 0) {
      // Fit map to show all playgrounds
      const group = new L.FeatureGroup(
        playgrounds.map(playground => 
          L.marker([playground.latitude, playground.longitude])
        )
      );
      map.fitBounds(group.getBounds().pad(0.1));
    }
  }, [map, playgrounds]);

  return null;
};

export const InteractiveMap = () => {
  const [playgrounds, setPlaygrounds] = useState<Playground[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlaygrounds = async () => {
      try {
        const response = await fetch('https://raw.githubusercontent.com/GBNinon/playgroundsibiza/refs/heads/main/maps.json');
        const data = await response.json();
        console.log('Fetched playgrounds:', data);
        setPlaygrounds(data);
      } catch (error) {
        console.error('Error fetching playground data:', error);
        // Fallback data for testing
        setPlaygrounds([
          { id: 1, name: "Ibiza Town Playground", latitude: 38.9067, longitude: 1.4206, description: "Central playground in Ibiza Town" },
          { id: 2, name: "Santa Eulalia Beach Play Area", latitude: 38.9847, longitude: 1.5347, description: "Beachside playground" },
          { id: 3, name: "San Antonio Family Park", latitude: 38.9804, longitude: 1.3033, description: "Large family playground" },
          { id: 4, name: "Playa d'en Bossa Play Zone", latitude: 38.8789, longitude: 1.4089, description: "Beach playground area" },
          { id: 5, name: "Es Vedra Viewpoint", latitude: 38.8661, longitude: 1.1960, description: "Scenic viewpoint playground" },
          { id: 6, name: "Cala Llonga Family Area", latitude: 38.9200, longitude: 1.5100, description: "Beach family area" }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchPlaygrounds();
  }, []);

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="relative h-80 bg-blue-200 rounded-xl overflow-hidden flex items-center justify-center">
          <div className="text-gray-600">Loading interactive map...</div>
        </div>
        {/* Map Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <a 
            href="/eatmaps"
            className="bg-black text-white p-4 rounded-xl flex flex-col items-center justify-center space-y-2 h-20 hover:bg-gray-800 transition-colors"
          >
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center">
                <span className="text-white text-lg font-bold">+</span>
              </div>
            </div>
            <span className="text-sm font-medium">Eat Map</span>
          </a>
          <a 
            href="/map-spots"
            className="bg-black text-white p-4 rounded-xl flex flex-col items-center justify-center space-y-2 h-20 hover:bg-gray-800 transition-colors"
          >
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center">
                <span className="text-white text-lg font-bold">×</span>
              </div>
            </div>
            <span className="text-sm font-medium">Play Map</span>
          </a>
        </div>
      </div>
    );
  }

  // Center of Ibiza
  const ibizaCenter: [number, number] = [38.9067, 1.4206];

  return (
    <div className="space-y-4">
      {/* Interactive Map */}
      <div className="relative h-80 rounded-xl overflow-hidden shadow-lg">
        <MapContainer
          center={ibizaCenter}
          zoom={11}
          style={{ height: '100%', width: '100%' }}
          className="rounded-xl"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {/* Playground Markers */}
          {playgrounds.map((playground) => (
            <Marker
              key={playground.id}
              position={[playground.latitude, playground.longitude]}
              icon={playgroundIcon}
            >
              <Popup>
                <div className="p-2">
                  <h3 className="font-bold text-gray-900 mb-1">
                    {playground.name}
                  </h3>
                  {playground.description && (
                    <p className="text-sm text-gray-600 mb-2">
                      {playground.description}
                    </p>
                  )}
                  {playground.type && (
                    <div className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full mb-2">
                      {playground.type}
                    </div>
                  )}
                  <div className="text-xs text-gray-500">
                    📍 {playground.latitude.toFixed(4)}, {playground.longitude.toFixed(4)}
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
          
          <MapController playgrounds={playgrounds} />
        </MapContainer>

        {/* Playground Count Badge */}
        <div className="absolute top-4 left-4 bg-black/80 text-white px-4 py-2 rounded-full text-sm font-medium z-[1000]">
          {playgrounds.length} Playgrounds
        </div>
      </div>

      {/* Map buttons are now handled by FloatingNavigation component */}
    </div>
  );
};
