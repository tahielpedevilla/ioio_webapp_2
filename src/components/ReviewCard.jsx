import { useState } from "react";
import { Modal } from "./Modal";
import StarRating from "./StarRating";

const ReviewCard = ({ comments, rating, author, className = "" }) => {
  const [showCompleteReviewModal, setShowCompleteReviewModal] = useState();

  const toggleModal = () => setShowCompleteReviewModal(!showCompleteReviewModal);

  return (
    <>
      <div
        className={`flex-none snap-start w-fit min-w-0 max-w-[246px] max-h-[178px] relative flex-col justify-center items-center py-7 px-4 lg:py-10 lg:px-12 gap-8 h-fit rounded-xl shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] hover:cursor-pointer ${className}`}
        onClick={toggleModal}
      >
        <div className="flex flex-col items-center">
          <span className="text-[#111111] line-clamp-1 break-all">“{comments}“</span>
          <span className="text-[#111111] font-bold text-sm">{rating}</span>
          <div className="flex h-6 items-center my-1">
            <StarRating rating={rating} />
          </div>
          <span className="text-[#111111] font-bold text-sm line-clamp-1 break-all">{author}</span>
        </div>
      </div>
      {showCompleteReviewModal && (
        <Modal toggleModal={toggleModal}>
          <div className="flex w-full flex-col pt-12 pb-6 px-10 justify-center items-center">
            <p className="text-md lg:text-lg text-center">“{comments}“</p>
            <div className="flex h-6 items-center my-1 mt-6">
              <StarRating rating={rating} />
            </div>
            <span className="text-[#111111] font-bold text-sm line-clamp-1 break-all mt-2">
              {author}
            </span>
          </div>
        </Modal>
      )}
    </>
  );
};

export default ReviewCard;
