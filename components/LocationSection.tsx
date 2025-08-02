'use client';

import React from 'react';
import Image from 'next/image';
import GoogleMap from './GoogleMap';

interface LocationSectionProps {
  apiKey?: string;
  location?: {
    lat: number;
    lng: number;
  };
}

const LocationSection: React.FC<LocationSectionProps> = ({
  apiKey,
  location = { lat: 25.1972, lng: 55.2744 }, // Default coordinates for Dubai (MBR City)
}) => {
  const hasApiKey = !!apiKey;

  return (
    <section id="location" className="py-20 bg-white">
      {/* <div className="container mx-auto px-4 text-center">
        <h2 className="section-title text-5xl mb-8 text-gray-900">
          Strategic Location
        </h2>
        <div className="max-w-4xl mx-auto mb-12">
          <p className="elegant-text text-lg text-gray-600 leading-relaxed">
            Located in Mohamed Bin Rashid City, District 11, The Spark offers unparalleled access to Dubai&apos;s key attractions while providing a peaceful residential environment. Enjoy proximity to Downtown Dubai, Dubai Mall, and major highways, making your daily commute and leisure activities convenient and enjoyable.
          </p>
        </div>

        <div className="mb-12">
          {hasApiKey ? (
            <GoogleMap 
              apiKey={apiKey!}
              location={location}
              height="500px"
              className="rounded-lg shadow-md"
            />
          ) : (
            <Image
              src="https://placehold.co/1200x600/e3e3e3/333333?text=The+Spark+Location+Map"
              alt="The Spark Location Map"
              width={1200}
              height={600}
              className="w-full h-auto image-hover rounded-lg shadow-md"
            />
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
            <h3 className="text-xl font-light mb-3">Proximity</h3>
            <ul className="text-gray-600 space-y-2">
              <li>10 minutes to Downtown Dubai</li>
              <li>15 minutes to Dubai International Airport</li>
              <li>5 minutes to Meydan One Mall</li>
              <li>20 minutes to Palm Jumeirah</li>
            </ul>
          </div>
          
          <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
            <h3 className="text-xl font-light mb-3">Transportation</h3>
            <ul className="text-gray-600 space-y-2">
              <li>Easy access to Al Khail Road</li>
              <li>Close to Sheikh Mohammed Bin Zayed Road</li>
              <li>Nearby bus stations</li>
              <li>Taxi service readily available</li>
            </ul>
          </div>
          
          <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
            <h3 className="text-xl font-light mb-3">Nearby Amenities</h3>
            <ul className="text-gray-600 space-y-2">
              <li>International schools</li>
              <li>Healthcare facilities</li>
              <li>Shopping centers</li>
              <li>Restaurants and cafés</li>
            </ul>
          </div>
        </div>
      </div> */}
    </section>
  );
};

export default LocationSection;