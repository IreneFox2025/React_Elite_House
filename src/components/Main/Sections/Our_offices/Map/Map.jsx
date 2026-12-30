
import "leaflet/dist/leaflet.css";
import "./Map.css";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import API_maps_CARTO from "../../../../../assets/API/api";

import L from "leaflet";
import map_marker from "../../../../../assets/images/map_lamdmark.png";
import offices from "../offices";

const Map = ({ translations, theme, onOfficeSelect }) => {
  const position = [42.87980170608824, 74.61613693700073];

  const customIcon = L.icon({
    iconUrl: map_marker,
    iconSize: [45, 60],
    iconAnchor: [20, 40],
  });

  const mapUrl =
    theme === "light"
      ? `https://basemaps.cartocdn.com/rastertiles/light_all/{z}/{x}/{y}{r}.png?key=${API_maps_CARTO}`
      : `https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png?key=${API_maps_CARTO}`;

  return (
    <MapContainer
      center={position}
      zoom={14}
      scrollWheelZoom={false}
      className="office-map"
    >
      <TileLayer
        url={mapUrl}
        attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>'
      />

      {offices.map((office) => (
        <Marker key={office.id} position={office.position} icon={customIcon}>
          <Popup>
            <div id="office_card_wrapper">
              <>
                <img
                  src={office.photo}
                  alt="Office"
                  className="office_card_photo"
                />
                <p className="office_adress">
                  {translations.officeAddress} {translations[office.addressKey]}
                </p>

                <div id="offices_card__divider"></div>

                <div id="office_contacts">
                  <p className="office_phones">
                    {translations.officePhone}
                    {translations.officePhoneValue}
                  </p>

                  <p className="office_phones">
                    {translations.officeSchedule}{" "}
                    {translations.officeScheduleValue}
                  </p>
                </div>
              </>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default Map;
