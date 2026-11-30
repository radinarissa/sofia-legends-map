import { TileLayer } from "react-leaflet";

export default function BaseTileLayer() {
  return (
    <TileLayer
      className="map-tiles"
      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
    />
  );
}