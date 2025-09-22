import { useState, useEffect } from 'react';
import { DeviceSelector } from './DeviceSelector';

interface Device {
  name: string;
  width: number;
  height: number;
}

interface PreviewFrameProps {
  src: string;
  className?: string;
}

export const PreviewFrame = ({ src, className = '' }: PreviewFrameProps) => {
  const [currentDevice, setCurrentDevice] = useState<Device>({
    name: "iPhone 16 Pro",
    width: 402,
    height: 874
  });
  const [isLoading, setIsLoading] = useState(true);

  const handleDeviceChange = (device: Device) => {
    setCurrentDevice(device);
    setIsLoading(true);
  };

  const handleIframeLoad = () => {
    setIsLoading(false);
  };

  return (
    <div className={`preview-container ${className}`}>
      {/* Top Bar */}
      <div className="preview-topbar">
        <div className="infos">
          <p className="left-preview-info font-karla">You are now in preview mode</p>
          <DeviceSelector 
            onDeviceChange={handleDeviceChange}
            initialDevice={currentDevice}
          />
        </div>
      </div>

      {/* Mobile Mockup */}
      <div 
        className="preview-mockup-mobile"
        style={{
          '--preview-mockup-width': `${currentDevice.width}px`,
          '--preview-mockup-height': `${currentDevice.height}px`
        } as React.CSSProperties}
      >
        <div className="content">
          {isLoading && (
            <div className="preview-loading-spinner" />
          )}
          <iframe
            className="inner"
            src={src}
            onLoad={handleIframeLoad}
            title="App Preview"
          />
        </div>
      </div>
    </div>
  );
};
