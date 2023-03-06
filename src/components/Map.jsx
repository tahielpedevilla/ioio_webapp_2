import React, { useState } from "react";
import { GoogleMap, Marker, Autocomplete } from "@react-google-maps/api";
import Close from "./icons/Close";
import Search from "./icons/Search";

const Map = ({ lat, lng, togleModal, selectLocation }) => {
  const [center, setCenter] = useState({ lat, lng });
  const [marker, setMarker] = useState(null);

  let autocomplete;

  const selectDirection = () => {
    const place = autocomplete.getPlace();

    if (!place.geometry || !place.geometry.location) {
      console.error("La ubicación seleccionada no tiene coordenadas");
      return;
    }

    const _lat = place.geometry.location.lat();
    const _lng = place.geometry.location.lng();

    console.log(`Latitud: ${_lat}, Longitud: ${_lng}`);
    setCenter({ lat: _lat, lng: _lng });
    setMarker({ lat: _lat, lng: _lng });
  };

  const onSubmit = () => {
    selectLocation(center);
    togleModal();
  };

  return (
    <GoogleMap
      center={center}
      zoom={15}
      mapContainerClassName="w-full h-full rounded-lg relative flex flex-col justify-between items-center"
      options={{
        disableDefaultUI: true,
        zoomControl: true
      }}
    >
      <button
        className="absolute right-0 mt-5 mr-5"
        onClick={togleModal}
      >
        <Close/>
      </button>

      <Autocomplete
        onPlaceChanged={selectDirection}
        onLoad={(auto) => (autocomplete = auto)}
        options={{ componentRestrictions: { country: "mx" } }} >
        <div className="relative flex mt-[60px] items-center w-[500px] h-[50px] rounded-full border border-[#D9D9D9] focus-within:border-[#323BD9] bg-white overflow-hidden">
          <div className="grid place-items-center h-full pr-4 pl-5 text-gray-300">
            <Search />
          </div>
          <input
            type="text"
            placeholder="Ingresa una direccion"
            className="relative outline-none text-base placeholder:text-[#666666] text-[#111111] pr-2"
          />
        </div>
      </Autocomplete >

      <button
        className="relative mb-[60px] bg-[#323BD9] py-[9px] px-[74px] text-white rounded-full"
        onClick={onSubmit}
      >
            Usar esta ubicación
      </button>

      {marker && (
        <Marker
          position={marker}
        />
      )}
    </GoogleMap>
  );
};

export default Map;
