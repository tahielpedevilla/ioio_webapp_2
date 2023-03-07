import ItemCardPrimary from "@/components/ItemCardPrimary";
import algoliasearch from "algoliasearch/lite";
import { ALGOLIA_API_KEY, ALGOLIA_APP_ID } from "config";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { useLocationContext } from "@/context/location";
import ButtonFilter from "@/components/buttonFilter";
import ModalMap from "@/components/ModalMap";

const searchClient = algoliasearch(ALGOLIA_APP_ID, ALGOLIA_API_KEY);
const index = searchClient.initIndex("item_index");

const Search = () => {
  const [data, setData] = useState([]);
  const [locationToSearch, setLocationToSearch] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [selectedNearMe, setSelectedNearMe] = useState(false);
  const [isSelectedLocation, setIsSelectedLocation] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("Items > Gardening and Outdoors");

  const router = useRouter();

  const { location } = useLocationContext();
  const { q, page } = router.query;

  const selectNearMe = () => {
    if (selectedNearMe) return setSelectedNearMe(false);
    setSelectedNearMe(true);
    setIsSelectedLocation(false);
    setLocationToSearch(location);
  };

  const selectLocationFilter = () => {
    if (isSelectedLocation) return setIsSelectedLocation(false);
    setSelectedNearMe(false);
    setIsSelectedLocation(true);
    setShowLocationModal(true);
  };

  const selectLocation = ({ lat, lng }) => setLocationToSearch({ position: { latitude: lat, longitude: lng } });

  const togleModal = () => setShowLocationModal(!showLocationModal);

  useEffect(() => {
    console.log(location.position.latitude);
    index.search(q, { page, aroundLatLng: "40.71, 100" }).then((result) => {
      setData({
        hits: result.hits,
        page: result.page,
        nbPages: result.nbPages
      });
    });
  }, [q, page, locationToSearch]);

  return (
    <>
      <Navbar />
      <div className='bg-[#FBFBFB]'>
        <div className="container mx-auto px-6">
          <div className="flex flex-col justify-start">
            <div className="pt-8 pb-[34px]">
              <ButtonFilter id={"nearme"} text={"Near me"} selected={selectedNearMe} onClick={selectNearMe} />
              <ButtonFilter
                id={"bylocation"}
                text={"By location"}
                selected={isSelectedLocation}
                onClick={selectLocationFilter}
              />
            </div>
            <div className="flex justify-center">
              <div className='grid grid-cols-4 justify-center gap-x-4 gap-y-8  place-content-center'>
                {data.hits?.map((hit) => (
                  <ItemCardPrimary
                    name={hit.name}
                    image={hit.indexable_thumb}
                    key={hit.id}
                    price={hit.full_price}
                    brand={hit.brand}/>
                ))}
              </div>
            </div>
          </div>
        </div>
        {showLocationModal && <ModalMap
          location={location}
          togleModal={togleModal}
          selectLocation={selectLocation}/>}
      </div>
    </>
  );
};

export default Search;
