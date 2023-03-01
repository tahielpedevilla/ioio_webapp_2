import ItemCardPrimary from '@/components/ItemCardPrimary';
import algoliasearch from 'algoliasearch/lite';
import { ALGOLIA_API_KEY, ALGOLIA_APP_ID } from 'config';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import { useLocationContext } from '@/context/location';
import ButtonFilter from '@/components/buttonFilter';

const searchClient = algoliasearch(ALGOLIA_APP_ID, ALGOLIA_API_KEY);
const index = searchClient.initIndex('item_index');

const Search = () => {
  const [data, setData] = useState([]);
  const [locationToSearch, setLocationToSearch] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const router = useRouter();

  const { location } = useLocationContext();
  const { q, page } = router.query;

  const selectLocation = () => {
    setShowLocationModal(true);
  };

  useEffect(() => {
    index.search(q, { page }).then((result) => {
      setData({
        hits: result.hits,
        page: result.page,
        nbPages: result.nbPages
      });
    });
  }, [q, page]);

  return (
    <>
      <Navbar />
      <div className='bg-[#FBFBFB]'>
        <ul>
          <ButtonFilter text={'Near me'} active={false} />
          <ButtonFilter
            text={'By location'}
            active={true}
          />
        </ul>
        <div className='container mx-auto flex-wrap flex gap-x-4 gap-y-8  place-content-center'>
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
    </>
  );
};

// const Map = () => {
//   return (
//     <Box w="400px" h="400px">
//       <AspectRatio ratio={1}>
//         <iframe
//           src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.952912260219!2d3.375295414770757!3d6.5276316452784755!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8b2ae68280c1%3A0xdc9e87a367c3d9cb!2sLagos!5e0!3m2!1sen!2sng!4v1567723392506!5m2!1sen!2sng'
//         />
//       </AspectRatio>
//     </Box>
//   );
// };

export default Search;
