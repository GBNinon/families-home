import { usePWA } from '@/hooks/usePWA';

export const InstallPrompt = () => {
  const { isInstallable, installApp } = usePWA();

  if (!isInstallable) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 bg-black text-white p-4 rounded-lg shadow-lg z-50 md:left-auto md:right-4 md:max-w-sm">
      <div className="flex items-center justify-between">
        <div className="flex-1 mr-3">
          <h3 className="font-semibold text-sm">Install Ibiza Families</h3>
          <p className="text-xs text-gray-300 mt-1">
            Add to your home screen for quick access
          </p>
        </div>
        <button
          onClick={installApp}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-medium transition-colors"
        >
          Install
        </button>
      </div>
    </div>
  );
};
