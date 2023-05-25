import { useEffect, useState } from "react";
import { GoogleMap, Marker, Autocomplete } from "@react-google-maps/api";
import Close from "./icons/Close";
import Search from "./icons/Search";

const ModalMap = ({ toggleModal, selectLocation, location, setFormattedAddress }) => {
  return (
    <div className="fixed top-0 z-10 left-0 w-full h-full flex justify-center items-center">
      <div className="fixed z-20 top-[50%] left-[50%] h-screen w-full md:h-[85vh] md:w-[90vw] md:max-h-[640px] md:max-w-[768px] translate-x-[-50%] translate-y-[-50%] md:rounded-xl overflow-hidden bg-white shadow-[hsl(206_22%_7%_/_35%)_0px_10px_38px_-10px,_hsl(206_22%_7%_/_20%)_0px_10px_20px_-15px] focus:outline-none">
        <Map location={location} toggleModal={toggleModal} selectLocation={selectLocation} setFormattedAddress={setFormattedAddress} />
      </div>
      <div className="fixed z-0 w-full h-full bg-black opacity-50" onClick={toggleModal} />
    </div>
  );
};

const Map = ({ location, selectLocation, toggleModal, setFormattedAddress }) => {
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

    if (setFormattedAddress) {
      setFormattedAddress(place.formatted_address);
    }
  };

  const handleOnClick = () => {
    if (selectedAddress) {
      selectLocation(center);
      toggleModal();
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
        className="bg-white absolute top-[16px] right-[16px] inline-flex appearance-none items-center p-3 justify-center rounded-full focus:outline-none"
        onClick={toggleModal}
      >
        <Close />
      </button>
      <Autocomplete
        onPlaceChanged={selectDirection}
        onLoad={(auto) => setAutocomplete(auto)}
        options={{ componentRestrictions: { country: "mx" } }}
        className="w-full px-4"
      >
        <div className="relative flex mt-[60px] text-sm lg:text-base h-[40px] lg:h-[50px] items-center w-full md:w-[500px] mx-auto rounded-full border border-[#D9D9D9] focus-within:border-[#323BD9] focus:border-none bg-white overflow-hidden">
          <div className="grid place-items-center h-full pl-5 text-gray-300">
            <Search />
          </div>
          <input
            type="text"
            maxLength="120"
            autoCapitalize="off"
            autoCorrect="off"
            autoComplete="off"
            placeholder="Escribe un lugar"
            className="h-full w-full outline-none focus:ring-0 border-none placeholder:text-[#666666] text-[#111111] pr-2"
          />
        </div>
      </Autocomplete>
      <button
        className="relative mb-[60px] bg-[#323BD9] py-[9px] px-[74px] text-white rounded-full"
        onClick={handleOnClick}
      >
        Usar esta ubicación
      </button>
      {selectedAddress && <Marker position={center} />}
    </GoogleMap>
  );
};
export default ModalMap;
