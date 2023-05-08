import Head from "next/head";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { useUserDataContext } from "@/context/userData";
import { createItemReview, getItemByUuid, getItemReviews } from "@/services/items";
import InputRating from "@/components/InputRating";
import { Modal } from "@/components/Modal";
import ReviewCard from "@/components/ReviewCard";
import PlusCircle from "@/components/icons/PlusCircle";
import ItemCardReview from "@/components/ItemCardReview";
import { currencyToSpanish } from "@/utils/transformPrice";

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(0);
  const [item, setItem] = useState({});
  const [nextPage, setNextPage] = useState(null);
  const [loadingMoreResults, setLoadingMoreResults] = useState(false);

  const router = useRouter();
  const { uuid } = router.query;

  const { accessToken, userData } = useUserDataContext();

  const clearInputs = () => {
    setComment("");
    setRating(0);
  };

  const toggleModal = () => {
    setIsOpen(!isOpen);
    clearInputs();
  };

  useEffect(() => {
    getItemReviews(uuid)
      .then(res => res.json())
      .then(json => setReviews(json))
      .catch(() => {});

    getItemByUuid(uuid)
      .then(res => res.json())
      .then(json => {
        if (!json.uuid) {
          return router.push("/");
        }
        setItem(json);
      }
      )
      .catch(() => {});
  }, [accessToken, uuid]);

  const handleOnSubmit = async (e) => {
    e.preventDefault();
    if (!comment) return;

    const body = {
      comment,
      rate: rating,
      target: `item_${item.uuid}`,
      reviewer_id: userData.id
    };

    try {
      await createItemReview(body, accessToken);
      setIsOpen(false);
    } catch (error) {
      console.error(error);
    }
  };

  const handleOnCommentChange = (e) => {
    setComment(e.target.value);
    e.target.style.height = "auto";
    e.target.style.height = e.target.scrollHeight + "px";
  };

  const getMoreReviews = () => {
    setLoadingMoreResults(true);
    getItemReviews(uuid, nextPage)
      .then(res => res.json())
      .then((res) => {
        setNextPage(res.next);
        setReviews([...reviews, ...res.results]);
        setLoadingMoreResults(false);
      })
      .catch((error) => console.error("Error message:", error));
  };

  const completePrice = `$${item.price}${item.frame ? "/" + item.frame.toLowerCase() : ""} (${item.currency})`;
  const redeablePrice = currencyToSpanish(completePrice);

  return (
    <>
      <Head>
        <title>ioio | Renta TODO lo que quieras</title>
      </Head>
      <>
        <main className="bg-[#FBFBFB] py-16">
          <div className="xl:container px-6 mx-auto custom-scrollbar">
            <div className="flex flex-col mb-6">
              <h1 className="text-2xl lg:text-[32px] leading-tight text-black font-bold">
              Reseñas
              </h1>
            </div>
            <ItemCardReview
              itemPrice={redeablePrice}
              itemName={item.name}
              itemImage={item.image}
              seller={item.brand}
            />
            {userData && <button
              onClick={toggleModal}
              className="flex gap-3 text-[#323BD9] hover:text-[#0D16B0] mt-8"
            >
              <PlusCircle />
              <span className="font-semibold">Escribir una reseña</span>
            </button>}
            <ListOfReviews reviews={reviews} nextPage={nextPage} getMoreReviews={getMoreReviews} loadingMoreResults={loadingMoreResults} />
            {isOpen && (
              <Modal toggleModal={toggleModal}>
                <form
                  className="flex md:min-w-[500px] w-full flex-col py-6 px-10 justify-center"
                  onSubmit={handleOnSubmit}
                >
                  <span className="text-black font-bold text-base lg:text-xl">Escribe tu reseña</span>
                  <textarea
                    type="text-area"
                    name="comment"
                    id="comment"
                    value={comment}
                    onChange={(e) => handleOnCommentChange(e)}
                    className="p-5 mt-6 border resize-y min-h-[130px] max-h-[300px] border-[#BBBBBB] rounded overflow-hidden"
                    placeholder="Me pareció..."
                  />
                  <label className="flex flex-col w-full mt-7 items-center">
                    <input type="text" name="rate" id="rate" className="hidden" value={rating} />
                    <InputRating rating={rating} setRating={setRating} />
                  </label>
                  <div className="flex flex-col items-center mt-8 gap-2">
                    <button
                      disabled={!rating || !comment}
                      type="submit"
                      className="relative bg-[#323BD9] hover:bg-[#0D16B0] text-white h-[40px] w-full max-w-[300px] px-14 rounded-full font-semibold disabled:bg-[#F5F5F5] disabled:text-[#00000040] disabled:border disabled:border-[#D9D9D9]"
                    >
                      Enviar
                    </button>
                    <button
                      onClick={toggleModal}
                      className="bg-white items-centerw-full max-w-[300px] p-3 justify-center font-semibold text-base text-[#323BD9] hover:text-[#0D16B0]"
                    >
                      Cancelar
                    </button>
                  </div>
                </form>
              </Modal>
            )}
          </div>
        </main>
      </>
    </>
  );
};

const ListOfReviews = ({ reviews, nextPage, getMoreReviews, loadingMoreResults }) => {
  return (
    <div className="flex flex-col justify-center">
      <div className="mt-8 grid grid-cols-[repeat(auto-fill,_minmax(246px,1fr))] justify-center gap-x-4 gap-y-6">
        <ReviewCard
          className="max-w-none"
          comments={
            "Este producto es una excelente opción para aquellos que buscan calidad y buen precio. Su diseño es moderno y elegante, lo que lo convierte en una pieza atractiva para cualquier hogar. Además, su funcionalidad es muy versátil y se adapta a múltiples usos. Su durabilidad y resistencia son notables, lo que garantiza una larga vida útil. En definitiva, una compra inteligente para aquellos que buscan un producto de alta calidad a un precio asequible."
          }
          rating={4.1}
          author={"Elias"}
        />
      </div>
      {nextPage && <button
        onClick={getMoreReviews}
        disabled={loadingMoreResults}
        className="w-full rounded-full px-6 py-2 mx-auto max-w-sm border-2 border-[#323BD9] text-[#323BD9] hover:text-[#0D16B0] font-semibold mt-12"
      >
        {loadingMoreResults ? "Cargando" : "Ver más reseñas"}
      </button>}
    </div>
  );
};

export default Reviews;
