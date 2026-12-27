"use client";

import "leaflet/dist/leaflet.css";
import { useEffect } from "react";
import L from "leaflet";
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  Tooltip,
  useMap,
} from "react-leaflet";
import { SUMBAR_CENTER, type ExplorePlace } from "@/data/explore-places";

interface ExploreMapInnerProps {
  places: ExplorePlace[];
  selectedPlaceId: string | null;
  onSelectPlace: (place: ExplorePlace) => void;
}

function createNumberedMarkerIcon(rank: number, isSelected: boolean): L.DivIcon {
  const bg = isSelected ? "#1E40AF" : "#2166E8";
  const ring = isSelected ? "0 0 0 5px rgba(33,102,232,0.28)" : "0 3px 10px rgba(15,23,42,0.28)";
  const size = isSelected ? 34 : 30;

  return L.divIcon({
    className: "lintasa-numbered-marker",
    html: `<div style="
      width:${size}px;
      height:${size}px;
      border-radius:9999px;
      background:${bg};
      color:#ffffff;
      border:2.5px solid #ffffff;
      box-shadow:${ring};
      display:flex;
      align-items:center;
      justify-content:center;
      font-weight:700;
      font-size:13px;
      font-family:system-ui,-apple-system,sans-serif;
      transition:transform 0.15s ease;
    ">${rank}</div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2],
  });
}

function createUserLocationIcon(): L.DivIcon {
  return L.divIcon({
    className: "lintasa-user-marker",
    html: `<div style="
      width:18px;
      height:18px;
      border-radius:9999px;
      background:#0EA5E9;
      border:3px solid #ffffff;
      box-shadow:0 0 0 5px rgba(14,165,233,0.25);
    "></div>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
  });
}

function MapViewController({
  selectedPlace,
  places,
}: {
  selectedPlace: ExplorePlace | null;
  places: ExplorePlace[];
}) {
  const map = useMap();

  useEffect(() => {
    if (selectedPlace) {
      map.flyTo([selectedPlace.lat, selectedPlace.lng], 12, {
        duration: 0.7,
      });
      return;
    }

    if (places.length > 1) {
      const bounds = L.latLngBounds(places.map((p) => [p.lat, p.lng]));
      map.fitBounds(bounds, { padding: [46, 46], maxZoom: 11 });
    } else if (places.length === 1) {
      map.setView([places[0].lat, places[0].lng], 12);
    }
  }, [map, selectedPlace, places]);

  return null;
}

export function ExploreMapInner({
  places,
  selectedPlaceId,
  onSelectPlace,
}: ExploreMapInnerProps) {
  const selectedPlace =
    places.find((place) => place.id === selectedPlaceId) ?? null;

  return (
    <MapContainer
      center={SUMBAR_CENTER}
      zoom={9}
      scrollWheelZoom={true}
      className="z-0 h-[360px] w-full sm:h-[400px]"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <MapViewController selectedPlace={selectedPlace} places={places} />

      {/* Posisi Anda */}
      <Marker position={SUMBAR_CENTER} icon={createUserLocationIcon()}>
        <Tooltip direction="bottom" offset={[0, 10]} permanent>
          <span className="text-[11px] font-bold text-[#0F172A]">
            Posisi Anda
          </span>
        </Tooltip>
      </Marker>

      {/* Numbered Place Markers */}
      {places.map((place, index) => {
        const isSelected = place.id === selectedPlaceId;
        return (
          <Marker
            key={place.id}
            position={[place.lat, place.lng]}
            icon={createNumberedMarkerIcon(index + 1, isSelected)}
            eventHandlers={{
              click: () => onSelectPlace(place),
            }}
          >
            <Tooltip direction="top" offset={[0, -16]} permanent={places.length <= 6}>
              <span className="text-[11px] font-semibold text-[#0F172A]">
                {place.shortName}
              </span>
            </Tooltip>
            <Popup>
              <div className="min-w-[160px] font-sans">
                <p className="text-[12.5px] font-bold text-[#0F172A]">
                  {index + 1}. {place.name}
                </p>
                <p className="mt-0.5 text-[11px] text-[#64748B]">
                  {place.distanceText} · {place.durationText}
                </p>
                <p className="mt-1 text-[11px] font-semibold text-[#2166E8]">
                  Rating {place.rating.toFixed(1)} · {place.priceLabel}
                </p>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}
