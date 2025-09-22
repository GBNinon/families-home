import { useState, useRef, useEffect } from 'react';

interface Device {
  name: string;
  width: number;
  height: number;
}

const DEVICES: Device[] = [
  { name: "iPhone 16 Pro Max", width: 440, height: 956 },
  { name: "iPhone 16 Pro", width: 402, height: 874 },
  { name: "iPhone 15 Plus", width: 430, height: 932 },
  { name: "iPhone 14", width: 390, height: 844 },
  { name: "iPhone SE (3e gen)", width: 375, height: 667 },
  { name: "Samsung Galaxy S24 Ultra", width: 384, height: 824 },
  { name: "Samsung Galaxy S24", width: 360, height: 780 },
  { name: "Samsung Galaxy S9", width: 360, height: 740 },
  { name: "Google Pixel 9 Pro", width: 448, height: 998 },
  { name: "Google Pixel 8", width: 412, height: 915 }
];

interface DeviceSelectorProps {
  onDeviceChange?: (device: Device) => void;
  initialDevice?: Device;
}

export const DeviceSelector = ({ onDeviceChange, initialDevice }: DeviceSelectorProps) => {
  const [selectedDevice, setSelectedDevice] = useState<Device>(
    initialDevice || DEVICES[1] // Default to iPhone 16 Pro
  );
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const handleDeviceSelect = (device: Device) => {
    setSelectedDevice(device);
    setIsDropdownOpen(false);
    onDeviceChange?.(device);
  };

  return (
    <div className="device-selector-container" ref={dropdownRef}>
      <div 
        className="selected-device-container"
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
      >
        <span className="font-karla">{selectedDevice.name}</span>
        <i className={`fa ${isDropdownOpen ? 'fa-angle-up' : 'fa-angle-down'} ml-2`} />
      </div>
      
      <ul className={`device-dropdown ${isDropdownOpen ? 'visible' : ''}`}>
        {DEVICES.map((device) => (
          <li 
            key={device.name}
            onClick={() => handleDeviceSelect(device)}
            className="cursor-pointer"
          >
            <p className="device-label font-karla">{device.name}</p>
            <span className="device-dimensions">
              {device.width}(px) x {device.height}(px)
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};
