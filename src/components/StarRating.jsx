import RateStar from "./icons/RateStar";

const StarRating = ({ rating = 3.1 }) => {
  const stars = Array.from({ length: 5 }, (_, i) => (
    <span
      key={i}
      className={i < Math.floor(rating) ? "text-yellow-500" : "text-gray-300"}
    >
      <RateStar width="24" height="24" />
    </span>
  ));

  return <div className="flex">{stars}</div>;
};

export default StarRating;
