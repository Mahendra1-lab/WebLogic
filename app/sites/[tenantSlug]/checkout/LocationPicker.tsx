'use client';

import { useState, useEffect } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
  useMap,
} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

const customIcon = new L.Icon({
  iconUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  iconRetinaUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const JAIPUR_CENTER = { lat: 26.9124, lng: 75.7873 };

function LocationMarker({ position, setPosition }: any) {
  const map = useMapEvents({
    click(e) {
      setPosition(e.latlng);
      map.flyTo(e.latlng, map.getZoom());
    },
  });

  return position === null ? null : (
    <Marker position={position} icon={customIcon}></Marker>
  );
}

function RecenterAutomatically({ position }: { position: any }) {
  const map = useMap();
  useEffect(() => {
    if (position) {
      map.flyTo(position, 16);
    }
  }, [position, map]);
  return null;
}

export default function LocationPicker({
  onAddressSelect,
}: {
  onAddressSelect: (address: string) => void;
}) {
  const [position, setPosition] = useState<{ lat: number; lng: number } | null>(
    null,
  );
  const [loading, setLoading] = useState(false);
  const [fetchedAddress, setFetchedAddress] = useState('');

  // Address fetch karne ka function
  const getAddress = async (lat: number, lng: number) => {
    setLoading(true);
    try {
      // 👇 Ab hum apni API ko call kar rahe hain, direct Nominatim ko nahi
      const res = await fetch(`/api/geocode?lat=${lat}&lng=${lng}`);
      const data = await res.json();

      if (data && data.display_name) {
        setFetchedAddress(data.display_name);
      } else {
        setFetchedAddress('Address not found, please try another spot.');
      }
    } catch (err) {
      console.error(err);
      setFetchedAddress('Error fetching address.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (position) {
      getAddress(position.lat, position.lng);
    }
  }, [position]);

  // Jab user "Confirm" dabaye
  const handleConfirm = () => {
    if (fetchedAddress && !loading) {
      onAddressSelect(fetchedAddress); // Parent (CheckoutClient) ko bhejein
    }
  };

  const handleLocateMe = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setPosition({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        },
        () => alert('Please allow location access.'),
      );
    }
  };

  return (
    <div className='mt-4 relative'>
      <button
        type='button'
        onClick={handleLocateMe}
        className='bg-blue-600 text-white px-4 py-2 rounded-lg mb-4 text-sm font-semibold hover:bg-blue-700 transition'
      >
        📍 Locate Me (Jaipur Only)
      </button>

      <div className='h-64 w-full rounded-lg overflow-hidden border border-gray-300 relative z-0'>
        {/* Map ke upar address dikhane wala box */}
        {(loading || fetchedAddress) && (
          <div className='absolute top-2 left-2 right-2 z-[1000] bg-white/95 backdrop-blur-sm p-3 rounded-md shadow-md border border-gray-200 text-sm flex flex-col gap-2'>
            {loading ? (
              <span className='text-blue-600 animate-pulse'>
                Fetching address...
              </span>
            ) : (
              <>
                <span className='text-gray-800 font-medium'>
                  📍 {fetchedAddress}
                </span>
                <button
                  type='button'
                  onClick={handleConfirm}
                  className='bg-black text-white px-3 py-1 rounded text-xs font-bold self-end hover:bg-gray-800'
                >
                  Confirm Location
                </button>
              </>
            )}
          </div>
        )}

        <MapContainer
          center={[JAIPUR_CENTER.lat, JAIPUR_CENTER.lng]}
          zoom={12}
          style={{ height: '100%', width: '100%' }}
          maxBounds={[
            [26.6, 75.4],
            [27.2, 76.2],
          ]}
        >
          <TileLayer url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png' />
          <LocationMarker position={position} setPosition={setPosition} />
          <RecenterAutomatically position={position} />
        </MapContainer>
      </div>
    </div>
  );
}
