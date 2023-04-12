import RateStar from "./icons/RateStar";

const StarRating = ({ rating }) => {
  const stars = Array.from({ length: 5 }, (_, i) => (
    <span
      key={i}
      className={`mx-1 ${i < Math.floor(rating) ? "text-yellow-400" : "text-gray-200"}`}
    >
      <RateStar width="24" height="24" />
    </span>
  ));

  return <div className="flex">{stars}</div>;
};

export default StarRating;
