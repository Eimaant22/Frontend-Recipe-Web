import React from "react";
import { Link } from "react-router-dom";

const Card = ({ idMeal, title, Mealimg }) => {
  return (
    <div className="w-[15rem] h-[22rem] my-4 mx-2 overflow-hidden bg-amber-600 flex flex-col p-3 rounded-md">
      <img
        src={Mealimg}
        className="rounded-md h-[13rem] shadow-md object-cover"
        alt={title}
      />
    <h3 className="text-white pt-4 text-md font-semibold">
  {title.length > 50 ? `${title.slice(0, 50)}...` : title}
</h3>

      <Link
        to={`/recipe/${idMeal}`}
        className="mt-3 bg-white text-amber-600 py-1 px-3 rounded text-sm text-center hover:bg-gray-200 transition"
      >
        See More
      </Link>
    </div>
  );
};

export default Card;
