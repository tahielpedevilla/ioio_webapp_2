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
import CategorySelect from "@/components/CategorySelect";
import EmptyResults from "@/components/icons/EmptyResults";
import Head from "next/head";
import Breadcrumb from "@/components/icons/Breadcrumb";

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

  const [results, setResults] = useState({
    hits: [],
    page: 0,
    nbPages: 0
  });
  const [locationToSearch, setLocationToSearch] = useState({ position: undefined });
  const [isSelectedNearMeFilter, setIsSelectedNearMeFilter] = useState(false);
  const [isSelectedLocationFilter, setIsSelectedLocationFilter] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState("");
  const [pageNumber, setPageNumber] = useState(1);
  const [isOpenModal, setIsOpenModal] = useState(false);

  useEffect(() => {
    if (page) setPageNumber(Number(page));
  }, [page]);

  useEffect(() => {
    setCategoryFilter("");
  }, []);

  const toggleModal = () => setIsOpenModal(!isOpenModal);

  const changeCategoryFilter = (category) => setCategoryFilter(category);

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
      setLocationToSearch({ position: undefined });
      setIsSelectedLocationFilter(false);
      return;
    }

    setIsSelectedNearMeFilter(false);
    setPageNumber(1);
    toggleModal();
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
    if (categoryFilter) { options.facetFilters = [`all_categories:${categoryFilter}`]; }
    if (category && !categoryFilter) {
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
  }, [q, pageNumber, locationToSearch, categoryFilter, category]);

  if (!results.hits) return;

  return (
    <>
      <Head>
        <title>Busqueda | ioio</title>
      </Head>
      <>
        <main className="bg-[#FBFBFB] pb-16">
          <div className="xl:container mx-auto px-6 pt-8">
            <div className="flex flex-col">
              <Breadcrumb categoryFilter={categoryFilter} categories={categories} />
              <div className="mt-6 pb-[34px] flex flex-row gap-3 items-center md:gap-4 flex-wrap justify-between">
                <div className="flex flex-row items-center gap-2 md:gap-4">
                  <ButtonFilter
                    text="Cerca de mí"
                    selected={isSelectedNearMeFilter}
                    onClick={selectNearMeFilter}
                  />
                  <ButtonFilter
                    text="Por ubicación"
                    selected={isSelectedLocationFilter}
                    onClick={selectLocationFilter}
                  />
                  {isOpenModal && (
                    <ModalMap
                      location={location}
                      selectLocation={selectLocation}
                      toggleModal={toggleModal}
                    />
                  )}
                </div>
                <CategorySelect categories={categories} changeCategoryFilter={changeCategoryFilter} />
              </div>
              {results.hits.length !== 0
                ? <div className="grid grid-cols-[repeat(auto-fill,_minmax(160px,1fr))] lg:grid-cols-[repeat(auto-fill,_minmax(250px,1fr))] justify-center gap-x-4 gap-y-6">
                  {results.hits.map((hit) => (
                    <ItemCard
                      href={`/item/${hit.uuid}`}
                      title={hit.name}
                      image={hit.indexable_thumb}
                      key={hit.id}
                      price={currencyToSpanish(hit.full_price)}
                      seller={hit.brand}
                    />
                  ))}
                </div>
                : <div className="w-full flex flex-col justify-center items-center px-6 py-6 md:py-20">
                  <EmptyResults/>
                  <span className="text-center text-lg mt-8">No hay coincidencias con tu búsqueda,<br/>
                    <b>prueba con otra palabra</b></span>
                </div>
              }
            </div>
            {results.nbPages > 1 && (
              <Paginator
                currentPage={results.page + 1}
                totalPages={results.nbPages}
                onChangePage={onChangePage}
              />
            )}
          </div>
        </main>
      </>
    </>
  );
};

export default Search;
