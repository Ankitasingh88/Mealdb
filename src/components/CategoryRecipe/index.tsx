'use client'
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { RecipeListType, UserContextType } from "@/utils/types";
import { useUserContext } from "@/utils/contexts";

const CategoryRecipe = ({ idMeal, strMeal, strMealThumb }: RecipeListType) => {
  const { user, setUser } = useUserContext() as UserContextType;
  const [isFavourite, setIsFavourite] = useState(false);

  // Sync local state to global user favourites
  useEffect(() => {
    if (user?.favouriteRecipes) {
      setIsFavourite(user.favouriteRecipes.some(r => r.id === idMeal));
    }
  }, [user, idMeal]);

  const handleFavourite = () => {
    setUser((prevUser: any) => {
      const existingRecipes = prevUser?.favouriteRecipes || [];
      let updatedRecipes;
      if (existingRecipes.some((r: any) => r.id === idMeal)) {
        // Remove favourite
        updatedRecipes = existingRecipes.filter((r: any) => r.id !== idMeal);
      } else {
        // Add favourite
        updatedRecipes = [
          ...existingRecipes,
          { id: idMeal, recipeName: strMeal }
        ];
      }
      return { ...prevUser, favouriteRecipes: updatedRecipes };
    });
  };

  return (
    <div className="grid grid-cols-4 md:grid-cols-3 mt-3.5 items-center bg-green-800 rounded-4xl p-4 shadow-md hover:scale-105 transition-transform">
      <button
        onClick={handleFavourite}
        className={`self-end mb-2 px-4 py-1 rounded ${isFavourite ? "bg-red-500 text-white" : "bg-gray-200 text-gray-900"} transition-colors`}
      >
        {isFavourite ? "Remove Favourite" : "Add as Favourite"}
      </button>
      <Link href={`/recipes/${idMeal}`} className="text-white font-sans text-center mb-2">
        {strMeal}
      </Link>
      <img src={strMealThumb} alt={strMeal} className="w-40 h-40 object-cover rounded" />
    </div>
  );
};

export default CategoryRecipe;