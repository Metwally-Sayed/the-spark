/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import React from 'react';

// Add Google Maps types
declare global {
  interface Window {
    initMap: (() => void) | undefined;
    google: any;
  }
}

// Define Google Maps types that we need
interface GoogleMapsType {
  maps: {
    Map: new (element: HTMLElement, options: { center: { lat: number; lng: number }; zoom: number }) => any;
    Marker: new (options: { position: { lat: number; lng: number }; map: any; title: string }) => any;
  };
}

// Declare google variable
declare const google: GoogleMapsType;

interface GoogleMapProps {
  apiKey: string;
  location: {
    lat: number;
    lng: number;
  };
  zoom?: number;
  height?: string;
  width?: string;
  className?: string;
}

const GoogleMap: React.FC<GoogleMapProps> = ({
  apiKey,
  location,
  zoom = 15,
  height = '500px',
  width = '100%',
  className = '',
}) => {
  const mapRef = React.useRef<HTMLDivElement>(null);
  const [mapLoaded, setMapLoaded] = React.useState(false);

  React.useEffect(() => {
    // Load Google Maps API script
    if (!document.querySelector(`script[src*="maps.googleapis.com/maps/api/js"]`)) {
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&callback=initMap`;
      script.async = true;
      script.defer = true;
      
      // Define the callback function
      window.initMap = () => {
        setMapLoaded(true);
      };
      
      document.head.appendChild(script);
    } else {
      setMapLoaded(true);
    }

    return () => {
      // Clean up the global callback
      window.initMap = undefined;
    };
  }, [apiKey]);

  React.useEffect(() => {
    if (mapLoaded && mapRef.current) {
      // Initialize the map
      const map = new google.maps.Map(mapRef.current, {
        center: location,
        zoom: zoom,
      });

      // Add a marker
      new google.maps.Marker({
        position: location,
        map: map,
        title: 'The Spark by ESNAAD',
      });
    }
  }, [mapLoaded, location, zoom]);

  return (
    <div 
      ref={mapRef} 
      style={{ height, width }} 
      className={`google-map ${className}`}
    >
      {!mapLoaded && (
        <div className="flex items-center justify-center h-full bg-gray-100">
          <p className="text-gray-500">Loading map...</p>
        </div>
      )}
    </div>
  );
};

export default GoogleMap;