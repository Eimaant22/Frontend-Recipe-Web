import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const RecipeDetail = () => {
  const { id } = useParams(); // get meal ID from URL
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
        const data = await res.json();
        setRecipe(data.meals[0]); // get full recipe
      } catch (error) {
        console.error("Failed to fetch recipe details:", error);
      }
    };

    fetchRecipe();
  }, [id]);

  if (!recipe) return <p className="text-center mt-10">Loading recipe...</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <Link to="/" className="bg-gray-600 text-white rounded-md px-3 py-2">&larr; Back to Recipes</Link>
      
      <h1 className="text-3xl font-bold mt-5">{recipe.strMeal}</h1>
      <img
        src={recipe.strMealThumb}
        alt={recipe.strMeal}
        className="mt-4 rounded-2xl shadow-lg w-full max-h-[400px] object-cover"
      />
      
      <h2 className="mt-6 text-xl font-semibold">Instructions:</h2>
      <p className="mt-2 text-gray-700 whitespace-pre-wrap">{recipe.strInstructions}</p>

      {recipe.strYoutube && (
        <div className="mt-6">
          <h3 className="text-lg font-semibold">Video Tutorial:</h3>
          <a
            href={recipe.strYoutube}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600"
          >
            Click to watch on Youtube
          </a>
        </div>
      )}
    </div>
  );
};

export default RecipeDetail;
