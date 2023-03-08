import ItemCardPrimary from "@/components/ItemCardPrimary";
import algoliasearch from "algoliasearch/lite";
import { ALGOLIA_API_KEY, ALGOLIA_APP_ID } from "config";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { useLocationContext } from "@/context/location";
import ButtonFilter from "@/components/buttonFilter";
import ModalMap from "@/components/ModalMap";
import { getCategories } from "@/services/categories";
import Paginator from "@/components/Paginator";

const searchClient = algoliasearch(ALGOLIA_APP_ID, ALGOLIA_API_KEY);
const index = searchClient.initIndex("item_index");

export const getServerSideProps = async () => {
  const categories = await getCategories();

  return {
    props: {
      categories
    }
  };
};

const Search = ({ categories }) => {
  const router = useRouter();
  const { location } = useLocationContext();
  const { q, page } = router.query;

  const [results, setResults] = useState([]);
  const [locationToSearch, setLocationToSearch] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [isSelectedNearMeFilter, setIsSelectedNearMeFilter] = useState(false);
  const [isSelectedLocationFilter, setIsSelectedLocationFilter] = useState(false);
  const [pageNumber, setPageNumber] = useState(1);

  useEffect(() => {
    if (page) setPageNumber(Number(page));
  }, []);

  const selectNearMeFilter = () => {
    setIsSelectedNearMeFilter(!isSelectedNearMeFilter);
    setIsSelectedLocationFilter(false);
    setLocationToSearch(isSelectedNearMeFilter ? undefined : location);
    setPageNumber(1);
  };

  const selectLocationFilter = () => {
    if (isSelectedLocationFilter) {
      setLocationToSearch(undefined);
      setIsSelectedLocationFilter(false);
      return;
    }
    setIsSelectedNearMeFilter(false);
    setShowLocationModal(true);
    setPageNumber(1);
  };

  const selectLocation = ({ lat, lng }) => {
    setLocationToSearch({ position: { latitude: lat, longitude: lng } });
    setIsSelectedLocationFilter(true);
  };

  const togleModal = () => setShowLocationModal(!showLocationModal);

  const onChangePage = (pageNumber) => { setPageNumber(pageNumber); };

  useEffect(() => {
    const options = {
      page: pageNumber - 1
    };

    if (locationToSearch) options.aroundLatLng = `${locationToSearch.position.latitude}, ${locationToSearch.position.longitude}`;

    index.search(q, options).then((result) => {
      setResults({
        hits: result.hits,
        page: result.page,
        nbPages: result.nbPages
      });
    });
  }, [q, pageNumber, locationToSearch]);

  return (
    <>
      <Navbar />
      <div className='bg-[#FBFBFB]'>
        <div className="container mx-auto px-6">
          <div className="flex flex-col justify-start">
            <div className="pt-8 pb-[34px]">
              <ButtonFilter id={"nearme"} text={"Near me"} selected={isSelectedNearMeFilter} onClick={selectNearMeFilter} />
              <ButtonFilter
                id={"bylocation"}
                text={"By location"}
                selected={isSelectedLocationFilter}
                onClick={selectLocationFilter}
              />
            </div>
            <div className="flex justify-center">
              <div className='grid grid-cols-4 justify-center gap-x-4 gap-y-8  place-content-center'>
                {results.hits?.map((hit) => (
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
          <Paginator currentPage={results.page + 1} totalPages={results.nbPages} onChangePage={onChangePage} url={"http://localhost:3000/search?page="}/>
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
