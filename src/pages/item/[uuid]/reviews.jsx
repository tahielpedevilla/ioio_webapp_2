import InputRating from "@/components/InputRating";
import { ModalFull } from "@/components/Modal";
import ReviewCard from "@/components/ReviewCard";
import PlusCircle from "@/components/icons/PlusCircle";
import { useUserDataContext } from "@/context/userData";
import { createItemReview, getItemByUuid, getItemReviews } from "@/services/items";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

const reviews = () => {
  const [reviews, setReviews] = useState(undefined);
  const [open, setOpen] = useState(false);
  const [comment, setComment] = useState(undefined);
  const [rating, setRating] = useState(0);
  const [item, setItem] = useState(undefined);

  const router = useRouter();
  const { uuid } = router.query;

  const { accessToken, userData } = useUserDataContext();

  const clearInputs = () => {
    setComment(undefined);
    setRating(undefined);
  };

  const toggleModal = () => {
    setOpen(!open);
    clearInputs();
  };

  useEffect(() => {
    if (accessToken) {
      getItemReviews(uuid)
        .then((response) => response.json())
        .then(response => setReviews(response))
        .catch(() => {});

      getItemByUuid(uuid, accessToken)
        .then((response) => response.json())
        .then((json) => {
          if (!json.uuid) { return router.push("/"); };
          setItem(json);
        })
        .catch(() => {});
    }
  }, [accessToken]);

  if (!reviews) return;

  const handleOnSubmit = (e) => {
    e.preventDefault();
    if (!e.target.comment.value) return;

    const body = {
      comment,
      rate: rating,
      target: "item_937",
      reviewer_id: userData.id
    };
    createItemReview(body, accessToken)
      .then((response) => response.json())
      .then((response) => {

      })
      .then(() => {
        setOpen(false);
      })
      .catch(() => {});
  };

  const handleOnCommentChange = (e) => {
    setComment(e.target.value);
    e.target.style.height = "auto";
    e.target.style.height = e.target.scrollHeight + "px";
  };

  return (
    <div>
      <button onClick={toggleModal} className="flex gap-3 text-[#323BD9] hover:text-[#0D16B0]">
        <PlusCircle />
        <span className="font-semibold">Escribir una reseña</span>
      </button>
      <div className="">
        {reviews.results.map((review, i) => (
          <ReviewCard key={i} comments={"Este producto es una excelente opción para aquellos que buscan calidad y buen precio. Su diseño es moderno y elegante, lo que lo convierte en una pieza atractiva para cualquier hogar. Además, su funcionalidad es muy versátil y se adapta a múltiples usos. Su durabilidad y resistencia son notables, lo que garantiza una larga vida útil. En definitiva, una compra inteligente para aquellos que buscan un producto de alta calidad a un precio asequible."} rating={4.5} author={"Elias"}/>
        ))}
      </div>
      {open && (
        <ModalFull toggleModal={toggleModal}>
          <form
            className="flex md:min-w-[500px] w-full flex-col py-6 px-10 justify-center"
            onSubmit={handleOnSubmit}
          >
            <span className="text-black font-bold text-2xl">Nueva reseña</span>
            <label className="flex flex-col w-full mt-7">
              Escribe tu opinión
              <textarea
                type="text-area"
                name="comment"
                id="comment"
                value={comment}
                onChange={(e) => handleOnCommentChange(e)}
                className="p-5 mt-1 border border-[#BBBBBB] rounded overflow-hidden"
                placeholder="Me pareció..."
              />
            </label>
            <label className="flex flex-col w-full mt-7">
              <input
                type="text"
                name="rate"
                id="rate"
                className="hidden"
                value={rating}
              />
              <InputRating rating={rating} setRating={setRating}/>
            </label>
            <div className="flex flex-col mt-8 gap-2">
              <button
                disabled={!rating || !comment}
                type="submit"
                className={`relative h-[40px] px-14 rounded-full font-semibold ${!rating || !comment ? "bg-[#F5F5F5] text-[#D9D9D9]" : "bg-[#323BD9] hover:bg-[#0D16B0] text-white"}`}
              >
              Crear review
              </button>
              <button
                onClick={toggleModal}
                className="bg-white items-center p-3 justify-center font-semibold text-base text-[#323BD9] hover:text-[#0D16B0]"
              >
              Cancelar
              </button>
            </div>
          </form>
        </ModalFull>
      )}
    </div>
  );
};

export default reviews;
