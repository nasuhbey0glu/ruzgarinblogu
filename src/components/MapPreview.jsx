import { MapContainer, Marker, TileLayer } from "react-leaflet";
import L from "leaflet";

const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

export default function MapPreview({ location }) {
  if (!location?.lat || !location?.lng) {
    return <div className="map-empty">Harita konumu eklenmemiş.</div>;
  }

  return (
    <div className="map-shell detail-map">
      <MapContainer center={[location.lat, location.lng]} zoom={11} dragging={false} scrollWheelZoom={false} className="map">
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker icon={markerIcon} position={[location.lat, location.lng]} />
      </MapContainer>
    </div>
  );
}
