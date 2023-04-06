import StarRating from "./StarRating";

const ReviewCard = () => {
  return (
    <div className="flex-none snap-start w-fit min-w-0 relative flex-col justify-center items-center py-7 px-4 lg:py-10 lg:px-14 gap-8 h-fit rounded-xl shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)]">
      <div className="flex flex-col items-center">
        <span className="text-[#666666] text-sm">Calificación</span>
        <div className="flex h-6 items-center my-1">
          <StarRating />
        </div>
        <span className="text-[#111111] font-bold text-sm">Autor</span>
      </div>
    </div>
  );
};

export default ReviewCard;
