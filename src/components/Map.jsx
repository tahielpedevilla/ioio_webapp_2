import { useEffect, useState } from "react";
import { GoogleMap, Marker, Autocomplete } from "@react-google-maps/api";
import Close from "./icons/Close";
import Search from "./icons/Search";

const Map = ({ location, togleModal, selectLocation }) => {
  const [center, setCenter] = useState({ lat: 0, lng: 0 });
  const [selectedAddress, setSelectedAddress] = useState(false);
  const [autocomplete, setAutocomplete] = useState(null);

  const getCoordinates = () => {
    if (location.position) {
      return {
        lat: location.position.latitude,
        lng: location.position.longitude
      };
    }
    return { lat: 19.4326, lng: -99.1332 };
  };

  useEffect(() => {
    const latlng = getCoordinates();
    setCenter(latlng);
  }, []);

  const selectDirection = () => {
    if (!autocomplete) return;
    const place = autocomplete.getPlace();

    if (!place.geometry || !place.geometry.location) return;

    const _lat = place.geometry.location.lat();
    const _lng = place.geometry.location.lng();
    setCenter({ lat: _lat, lng: _lng });
    setSelectedAddress(true);
  };

  const onSubmit = () => {
    if (selectedAddress) {
      selectLocation(center);
      togleModal();
    }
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
        onLoad={(auto) => { setAutocomplete(auto); }}
        options={{ componentRestrictions: { country: "mx" } }} >
        <div className="relative flex mt-[60px] items-center w-[500px] h-[50px] rounded-full border border-[#D9D9D9] focus-within:border-[#323BD9] bg-white overflow-hidden">
          <div className="grid place-items-center h-full pr-4 pl-5 text-gray-300">
            <Search />
          </div>
          <input
            type="text"
            placeholder="Ingresa una direccion"
            className="relative outline-none text-base w-full placeholder:text-[#666666] text-[#111111] pr-2"
          />
        </div>
      </Autocomplete >
      <button
        disabled={!selectedAddress}
        className={`relative mb-[60px] bg-[#323BD9] py-[9px] px-[74px] text-white rounded-full ${!selectedAddress ? "bg-opacity-50" : ""}`}
        onClick={onSubmit}
      >
            Usar esta ubicación
      </button>

      {selectedAddress && (
        <Marker
          position={center}
        />
      )}
    </GoogleMap>
  );
};

export default Map;
