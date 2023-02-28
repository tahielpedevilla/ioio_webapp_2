import algoliasearch from "algoliasearch/lite";
import { ALGOLIA_API_KEY, ALGOLIA_APP_ID } from "config";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

const searchClient = algoliasearch(ALGOLIA_APP_ID, ALGOLIA_API_KEY);
const index = searchClient.initIndex("item_index");

const Search = () => {
  const [data, setData] = useState([]);
  const router = useRouter();
  const { q, page } = router.query;

  useEffect(() => {
    index.search(q, { page }).then((result) => {
      setData({
        hits: result.hits,
        page: result.page,
        nbPages: result.nbPages,
      });
    });
  }, [q, page]);

  return (
    <div>
      <ul>
        {console.log(data)}
        {data.hits?.map((hit) => (
          <li key={hit.id}>{hit.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default Search;
