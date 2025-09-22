import { DeviceSelector } from './DeviceSelector';

interface Device {
  name: string;
  width: number;
  height: number;
}

interface PreviewTopBarProps {
  onDeviceChange?: (device: Device) => void;
  currentDevice?: Device;
}

export const PreviewTopBar = ({ onDeviceChange, currentDevice }: PreviewTopBarProps) => {
  return (
    <div className="preview-topbar">
      <div className="infos">
        <a href="/help" target="_blank" className="help absolute left-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className="text-yellow-500">
            <path d="M0 0h24v24H0z" fill="none"/>
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z"/>
          </svg>
        </a>
        
        <p className="left-preview-info font-karla hidden md:block">
          You are now in preview mode
        </p>

        <DeviceSelector 
          onDeviceChange={onDeviceChange}
          initialDevice={currentDevice}
        />

        {/* Format Selector */}
        <ul className="format-selector">
          <li className="active">
            <a href="#" data-format="mobile">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                <path d="M0 0h24v24H0z" fill="none"/>
                <path d="M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z"/>
              </svg>
            </a>
          </li>
          <li>
            <a href="#" data-format="tablet">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                <path d="M18.5 0h-14C3.12 0 2 1.12 2 2.5v19C2 22.88 3.12 24 4.5 24h14c1.38 0 2.5-1.12 2.5-2.5v-19C21 1.12 19.88 0 18.5 0zm-7 23c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm7.5-4H4V3h15v16z"/>
              </svg>
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};
