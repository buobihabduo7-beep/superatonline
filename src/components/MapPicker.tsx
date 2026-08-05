import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { MapPin, Navigation, Loader2, X } from 'lucide-react';

// Fix Leaflet marker icon issue in Vite/Bundled apps
const DefaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

interface MapPickerProps {
  lat: number;
  lng: number;
  onLocationSelect?: (lat: number, lng: number) => void;
  readOnly?: boolean;
}

export const MapPicker: React.FC<MapPickerProps> = ({
  lat,
  lng,
  onLocationSelect,
  readOnly = false
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Initialize Map if not already created
    if (!mapRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [lat || 36.7538, lng || 3.0588],
        zoom: lat ? 14 : 11,
        zoomControl: !readOnly,
        dragging: !readOnly,
        scrollWheelZoom: !readOnly
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
      }).addTo(map);

      const marker = L.marker([lat || 36.7538, lng || 3.0588], {
        draggable: !readOnly
      }).addTo(map);

      if (!readOnly && onLocationSelect) {
        // Drag end event
        marker.on('dragend', () => {
          const position = marker.getLatLng();
          onLocationSelect(position.lat, position.lng);
        });

        // Click on map event
        map.on('click', (e: L.LeafletMouseEvent) => {
          marker.setLatLng(e.latlng);
          onLocationSelect(e.latlng.lat, e.latlng.lng);
        });
      }

      mapRef.current = map;
      markerRef.current = marker;
    } else {
      // Update position if props change
      if (lat && lng) {
        mapRef.current.setView([lat, lng], mapRef.current.getZoom());
        markerRef.current?.setLatLng([lat, lng]);
      }
    }

    // Force map resize check
    setTimeout(() => {
      mapRef.current?.invalidateSize();
    }, 200);

    return () => {
      // Cleanup on unmount
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
        markerRef.current = null;
      }
    };
  }, []);

  const handleGetCurrentLocation = () => {
    if (!navigator.geolocation) {
      setLocationError('خاصية تحديد الموقع غير مدعومة في متصفحك الحالي');
      return;
    }

    setIsLocating(true);
    setLocationError(null);

    const onSuccess = (position: GeolocationPosition) => {
      const newLat = position.coords.latitude;
      const newLng = position.coords.longitude;

      if (mapRef.current && markerRef.current) {
        mapRef.current.setView([newLat, newLng], 16);
        markerRef.current.setLatLng([newLat, newLng]);
      }

      if (onLocationSelect) {
        onLocationSelect(newLat, newLng);
      }

      setIsLocating(false);
    };

    const onError = (error: GeolocationPositionError) => {
      // Try low accuracy fallback if high accuracy failed
      navigator.geolocation.getCurrentPosition(
        onSuccess,
        (fallbackErr) => {
          setIsLocating(false);
          let message = 'تعذر تحديد الموقع تلقائياً. يرجى النقر على الخريطة لاختيار موقعك.';
          if (fallbackErr.code === fallbackErr.PERMISSION_DENIED) {
            message = 'تم رفض إذن الوصول للموقع أو غير متاح في المعاينة. يرجى النقر على الخريطة لاختيار موقعك.';
          } else if (fallbackErr.code === fallbackErr.TIMEOUT) {
            message = 'انتهت مهلة تحديد الموقع. يرجى تحديد موقعك بالنقر على الخريطة.';
          }
          setLocationError(message);
        },
        { enableHighAccuracy: false, timeout: 5000, maximumAge: 60000 }
      );
    };

    navigator.geolocation.getCurrentPosition(
      onSuccess,
      onError,
      { enableHighAccuracy: true, timeout: 4000, maximumAge: 10000 }
    );
  };

  return (
    <div className="space-y-2">
      <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-100">
        <div ref={mapContainerRef} className="h-64 w-full z-0" />

        {!readOnly && (
          <button
            type="button"
            onClick={handleGetCurrentLocation}
            disabled={isLocating}
            className="absolute top-3 left-3 z-[400] bg-white text-emerald-700 px-3 py-2 rounded-xl text-xs font-bold shadow-md border border-slate-200 hover:bg-emerald-50 active:scale-95 transition-all flex items-center gap-1.5"
          >
            {isLocating ? (
              <Loader2 className="w-4 h-4 animate-spin text-emerald-600" />
            ) : (
              <Navigation className="w-4 h-4 text-emerald-600 fill-emerald-100" />
            )}
            <span>موقعي الحالي GPS</span>
          </button>
        )}

        {!readOnly && (
          <div className="absolute bottom-3 right-3 left-3 z-[400] bg-slate-900/85 backdrop-blur-md text-white text-xs px-3 py-2 rounded-xl flex items-center justify-between shadow-lg">
            <span className="flex items-center gap-1.5 font-medium">
              <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              انقر أو اسحب الدبوس لتحديد عنوان التوصيل بالضبط
            </span>
            <span className="text-[10px] text-slate-300 dir-ltr font-mono">
              {lat.toFixed(4)}, {lng.toFixed(4)}
            </span>
          </div>
        )}
      </div>

      {locationError && (
        <div className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-xl p-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="shrink-0 text-sm">⚠️</span>
            <span>{locationError}</span>
          </div>
          <button
            type="button"
            onClick={() => setLocationError(null)}
            className="p-1 text-amber-500 hover:text-amber-800 rounded-lg hover:bg-amber-100/60 transition-colors shrink-0"
            title="إغلاق"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
