import React, { useState } from "react";
import RateStar from "./icons/RateStar";

const InputRating = ({ rating, setRating }) => {
  const [hoverRating, setHoverRating] = useState(0);

  const handleStarClick = (index) => {
    setRating(index + 1);
  };

  const handleStarHover = (index) => {
    setHoverRating(index + 1);
  };

  const handleStarLeave = () => {
    setHoverRating(0);
  };

  return (

    <div className="flex items-center" onMouseLeave={handleStarLeave} >
      {[...Array(5)].map((_, i) => (
        <span
          key={i}
          onClick={() => handleStarClick(i)}
          onMouseEnter={() => handleStarHover(i)}
          className={`mx-1 cursor-pointer ${i < rating ? "text-yellow-400" : "text-gray-200"} ${i < hoverRating ? "text-yellow-400" : "text-gray-200"}`}
        >
          <RateStar width="24" height="24" />
        </span>
      ))}
    </div>
  );
};

export default InputRating;
