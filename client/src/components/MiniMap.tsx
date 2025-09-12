import { MapContainer, TileLayer, Marker } from "react-leaflet";
import L from "leaflet";

// Fix for default marker icon paths in Vite
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// Configure default icon
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

interface MiniMapProps {
  lat: number;
  lng: number;
  courtId: number;
}

export function MiniMap({ lat, lng, courtId }: MiniMapProps) {
  return (
    <div 
      className="h-24 w-full rounded-lg overflow-hidden border border-border"
      data-testid={`map-court-${courtId}`}
    >
      <MapContainer
        center={[lat, lng]}
        zoom={14}
        style={{ height: "100%", width: "100%" }}
        dragging={false}
        scrollWheelZoom={false}
        doubleClickZoom={false}
        zoomControl={false}
        attributionControl={true}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; <a href='https://www.openstreetmap.org/copyright'>OpenStreetMap</a> contributors"
        />
        <Marker position={[lat, lng]} />
      </MapContainer>
    </div>
  );
}