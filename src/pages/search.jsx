import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { ALGOLIA_API_KEY, ALGOLIA_APP_ID } from "config";
import algoliasearch from "algoliasearch/lite";
import { useLocationContext } from "@/context/location";
import { getCategories } from "@/services/categories";
import ItemCard from "@/components/ItemCard";
import ButtonFilter from "@/components/ButtonFilter";
import Paginator from "@/components/Paginator";
import ModalMap from "@/components/ModalMap";
import { currencyToSpanish } from "@/utils/transformPrice";
import { URLToCategory } from "@/utils/transformCategoryURL";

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
  const { location, requestLocation } = useLocationContext();
  const { q, page, category } = router.query;

  const [results, setResults] = useState([]);
  const [locationToSearch, setLocationToSearch] = useState(false);
  const [isSelectedNearMeFilter, setIsSelectedNearMeFilter] = useState(false);
  const [isSelectedLocationFilter, setIsSelectedLocationFilter] = useState(false);
  const [pageNumber, setPageNumber] = useState(1);

  useEffect(() => {
    if (page) setPageNumber(Number(page));
  }, []);

  const selectNearMeFilter = () => {
    if (location.state !== "accept") {
      requestLocation();
      alert("ACTIVA LA UBICACION PARA PODER UTILIZAR EL FILTRO (Near Me)");
      return;
    }
    setLocationToSearch(isSelectedNearMeFilter && location ? { position: undefined } : location);
    setIsSelectedNearMeFilter(!isSelectedNearMeFilter);
    setIsSelectedLocationFilter(false);
    setPageNumber(1);
  };

  const selectLocationFilter = () => {
    if (isSelectedLocationFilter) {
      setLocationToSearch(undefined);
      setIsSelectedLocationFilter(false);
      return;
    }

    setIsSelectedNearMeFilter(false);
    setPageNumber(1);
  };

  const selectLocation = ({ lat, lng }) => {
    setLocationToSearch({ position: { latitude: lat, longitude: lng } });
    setIsSelectedLocationFilter(true);
  };

  const onChangePage = (pageNumber) => setPageNumber(pageNumber);

  useEffect(() => {
    const options = {
      page: pageNumber - 1
    };

    if (locationToSearch.position) options.aroundLatLng = `${locationToSearch.position.latitude}, ${locationToSearch.position.longitude}`;
    if (category) {
      const indexableFilter = URLToCategory(category);
      options.facetFilters = [`all_categories:${indexableFilter}`];
    }

    index.search(q, options).then((result) => {
      setResults({
        hits: result.hits,
        page: result.page,
        nbPages: result.nbPages
      });
    });
  }, [q, pageNumber, locationToSearch]);

  return (
    <div className="bg-[#FBFBFB]">
      <div className="xl:container mx-auto px-6 pt-8">
        <div className="flex flex-col">
          <div className="pb-[34px] flex flex-row gap-4">
            <ButtonFilter
              text="Cerca de mí"
              selected={isSelectedNearMeFilter}
              onClick={selectNearMeFilter}
            />
            <ModalMap
              location={location}
              selectLocation={selectLocation}
              trigger={
                <ButtonFilter
                  text="Por ubicación"
                  selected={isSelectedLocationFilter}
                  onClick={selectLocationFilter}
                />
              }
            />
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,_minmax(160px,1fr))] lg:grid-cols-[repeat(auto-fit,_minmax(250px,1fr))] justify-center gap-x-4 gap-y-6">
            {results.hits?.map((hit) => (
              <ItemCard
                href="#"
                title={hit.name}
                image={hit.indexable_thumb}
                key={hit.id}
                price={currencyToSpanish(hit.full_price)}
                seller={hit.brand}
              />
            ))}
          </div>
        </div>
        <Paginator currentPage={results.page + 1} totalPages={results.nbPages} onChangePage={onChangePage} url={"http://localhost:3000/search?page="}/>
      </div>
    </div>
  );
};

export default Search;
