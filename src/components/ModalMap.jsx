import Map from "./Map";

function ModalMap ({ location, togleModal, selectLocation }) {
  return (
    <div className="fixed top-0 left-0 flex justify-center items-center w-full h-screen z-20 bg-[#111111] bg-opacity-60">
      <div className="flex w-[620px] h-[420px]">
        <Map lat={location.position.latitude} lng={location.position.longitude} togleModal={togleModal} selectLocation={selectLocation}/>
      </div>
    </div>
  );
}

export default ModalMap;
