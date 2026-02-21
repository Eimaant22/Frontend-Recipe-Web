import React, { useEffect, useState } from "react";
import Card from "./components/Card";

const CardBox = (props) => {
  const [mealData, setMealData] = useState([]);

  const fetchData = async () => {
    try {
      const url = `https://www.themealdb.com/api/json/v1/1/filter.php?c=${props.category}`;
      const response = await fetch(url);
      const result = await response.json();
      setMealData(result.meals);
    } catch (error) {
      console.error("Error fetching meals:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, [props.category]);

  return (
    <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-2 p-2">
      {mealData?.map((meal) => (
        <Card
          key={meal.idMeal}
          idMeal={meal.idMeal}
          title={meal.strMeal}
          Mealimg={meal.strMealThumb}
        />
      ))}
    </div>
  );
};

export default CardBox;

CardBox.defaultProps = {
category: "beaf",
};