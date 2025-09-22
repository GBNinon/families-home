export const HeroCard = () => {
  return (
    <div className="relative h-48 rounded-xl overflow-hidden">
      <img
        src="https://c.animaapp.com/mfpf3zdpNRfUXi/img/screenshot-2025-09-18-at-15-40-22.png"
        alt="August Family Favorites"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      <div className="absolute bottom-4 left-4 text-white">
        <h2 className="text-xl font-bold mb-1">August Family Favorites</h2>
        <p className="text-sm opacity-90">Plan #23: Glam at Parco's Boho...</p>
      </div>
      <div className="absolute bottom-4 right-4">
        <div className="flex space-x-2">
          <div className="w-2 h-2 bg-white rounded-full opacity-60"></div>
          <div className="w-2 h-2 bg-white rounded-full"></div>
        </div>
      </div>
    </div>
  );
};
