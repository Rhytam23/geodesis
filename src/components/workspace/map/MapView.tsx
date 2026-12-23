import React from 'react';
import ProfessionalGISMap from '../../ProfessionalGISMap';
import { useGeodesisTwin } from '../../../hooks/useGeodesisTwin';

/**
 * MapView (Batch 6 - Real Map Integration)
 * 
 * Wraps the production-grade ProfessionalGISMap.
 * Receives selected year from timeline state for future overlay reactivity.
 * Location selection is wired to central workspace state.
 */
interface MapViewProps {
  onLocationSelect?: (lat: number, lng: number) => void;
  selectedYear?: number;
}

export const MapView: React.FC<MapViewProps> = ({ selectedYear }) => {
  const { timeline, selectLocation: twinSelectLocation, selectedLocation: twinLocation } = useGeodesisTwin();
  const yearToShow = selectedYear || timeline.state.selectedYear;

  // The twin state is the single source of truth, so the sidebar and the map stay in sync
  const selectedLocation = twinLocation ? { lat: twinLocation.lat, lng: twinLocation.lng } : null;

  const handleLocationSelect = (lat: number, lng: number, meta?: any) => {
    twinSelectLocation(lat, lng, meta);
  };

  return (
    <div className="absolute inset-0 flex flex-col bg-[#F1F5F9]">
      {/* Map header bar (minimal) */}
      <div className="absolute top-0 left-0 right-0 z-30 px-4 py-4 hidden lg:flex items-center justify-center pointer-events-none">
        <div className="pointer-events-auto bg-white/95 backdrop-blur border border-[var(--geodesis-border)] rounded-2xl px-4 py-1 text-sm flex items-center gap-2 shadow-sm">
          <span className="font-medium">Mekong Delta — Digital Twin</span>
          {yearToShow && (
            <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">
              {yearToShow}
            </span>
          )}
        </div>
      </div>

      {/* The real ProfessionalGISMap */}
      <div className="flex-1">
        <ProfessionalGISMap
          onLocationSelect={handleLocationSelect}
          selectedLocation={selectedLocation}
          height="100%"
        />
      </div>
    </div>
  );
};
