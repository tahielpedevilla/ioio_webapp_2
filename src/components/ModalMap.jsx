import { useEffect, useState } from "react";
import { GoogleMap, Marker, Autocomplete } from "@react-google-maps/api";
import * as Dialog from "@radix-ui/react-dialog";
import Close from "./icons/Close";
import Search from "./icons/Search";

const ModalMap = ({ location, selectLocation, trigger }) => {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        {trigger}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="bg-[#111111]/60 data-[state=open]:animate-overlayShow fixed inset-0" />
        <Dialog.Content className="data-[state=open]:animate-contentShow fixed top-[50%] left-[50%] h-screen w-full  md:h-[85vh] md:w-[90vw] md:max-h-[640px] md:max-w-[768px] translate-x-[-50%] translate-y-[-50%] md:rounded-xl overflow-hidden bg-white shadow-[hsl(206_22%_7%_/_35%)_0px_10px_38px_-10px,_hsl(206_22%_7%_/_20%)_0px_10px_20px_-15px] focus:outline-none">
          <Map selectLocation={selectLocation} location={location} />
          <Dialog.Close asChild>
            <button
              className="focus:shadow-[#111111]/10 bg-white absolute top-[16px] right-[16px] inline-flex appearance-none items-center p-3 justify-center rounded-full focus:shadow-[0_0_0_2px] focus:outline-none"
              aria-label="Close"
            >
              <Close className="w-[14px] h-[14px]" />
            </button>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

const Map = ({ location, selectLocation }) => {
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

  const onClick = () => {
    if (selectedAddress) {
      selectLocation(center);
    }
  };

  return (
    <GoogleMap
      center={center}
      zoom={15}
      mapContainerClassName="w-full h-full relative flex flex-col justify-between items-center"
      options={{
        disableDefaultUI: true,
        zoomControl: true
      }}
    >
      <Autocomplete
        onPlaceChanged={selectDirection}
        onLoad={(auto) => setAutocomplete(auto)}
        options={{ componentRestrictions: { country: "mx" } }} className="w-full px-4">
        <div className="relative flex z-40 mt-[60px] text-sm lg:text-base h-[40px] lg:h-[50px] items-center w-full md:w-[500px] mx-auto rounded-full border border-[#D9D9D9] focus-within:border-[#323BD9] bg-white overflow-hidden">
          <div className="grid place-items-center h-full pr-4 pl-5 text-gray-300">
            <Search />
          </div>
          <input
            type="text"
            maxLength="120"
            autoCapitalize="off"
            autoCorrect="off"
            autoComplete="off"
            placeholder="Escribe un lugar"
            className="h-full w-full outline-none placeholder:text-[#666666] text-[#111111] pr-2"
          />
        </div>
      </Autocomplete>
      <Dialog.Close asChild>
        <button
          disabled={!selectedAddress}
          className={`relative mb-[60px] h-[40px] px-14 rounded-full font-semibold 
            ${!selectedAddress ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "bg-[#323BD9] text-white"}`
          }
          onClick={onClick}
        >
            Usar esta ubicación
        </button>
      </Dialog.Close>
      {selectedAddress && (
        <Marker
          position={center}
        />
      )}
    </GoogleMap>
  );
};

export default ModalMap;
