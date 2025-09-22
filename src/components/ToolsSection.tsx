export const ToolsSection = () => {
  return (
    <div className="relative h-40 rounded-xl overflow-hidden bg-gradient-to-br from-blue-200 via-purple-200 to-pink-200">
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Family Tools</h3>
        <p className="text-sm text-gray-700 mb-4">To find your Ibiza babysitter...</p>
        <button className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-2 rounded-full font-medium transition-colors">
          IBIZA BABYSITTERS
        </button>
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
