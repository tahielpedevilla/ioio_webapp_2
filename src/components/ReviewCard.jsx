import Star from "./icons/Star";

const ReviewCard = () => {
  const stars = [1, 2, 3, 4, 5];
  return (
    <div className="flex flex-col justify-center items-center py-[27px] px-5 gap-8 w-full h-fit rounded-xl shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)]">
      <div className="flex flex-col items-center">
        <span className="text-[#666666] font-normal text-sm">Calificación</span>
        <div className="flex h-6">
          {stars.map((_, index) => (<Star width={"24"} height={"24"} key={index}/>))}
        </div>
        <span className="text-[#111111] font-bold text-sm">Autor</span>
      </div>
    </div>
  );
};

export default ReviewCard;
