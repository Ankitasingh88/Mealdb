'use client'

import { useEffect, useState } from "react"
import { API_ENDPOINT } from "@/data/endpoint";
import { CategoryType} from "@/utils/types";
import Link from "next/link";
import { useUserContext } from "@/utils/contexts";
import { UserContextType } from "@/utils/types";
import { Heart } from "lucide-react";

const CategoryPage = () => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType[]>([])
  const { user, setUser } = useUserContext() as UserContextType

  const getCategories = async () => {
    const response = await fetch(`${API_ENDPOINT}categories.php`);
    const data = await response.json();

    const result: CategoryType[] = data.categories.map((item: any) => ({
      categoryName: item.strCategory,
      categoryImage: item.strCategoryThumb,
      categoryDescription: item.strCategoryDescription
    }));

    setSelectedCategory(result)
  };

  const handleFavourite = (categoryName: string) => {
    // Toggle favourite category
    setUser((prevUser: any) => ({
      ...prevUser,
      favouriteCategory:
        prevUser?.favouriteCategory === categoryName ? null : categoryName
    }));
  };


  /*const handleFavourite = (category: string) => {
        setUser(prevUser => {
            if (!prevUser) return prevUser;

            const isAlreadyFav = prevUser.favouriteCategory === category;

            return {
                ...prevUser,
                favouriteCategory: isAlreadyFav ? null : category
            };
        });
    };*/

  useEffect(() => {
    getCategories()
  }, [])

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 bg-gray-900 justify-center p-4">
      {selectedCategory.map((item: CategoryType, index: number) => (
        <div
          key={index}
          className="flex flex-col max-w-[400px] items-center bg-green-800 rounded-2xl p-4 shadow-md hover:scale-105 transition-transform"
        >
          <Link
            className="text-white font-semibold text-center mb-2"
            href={`/category/${item.categoryName}`}
          >
            {item.categoryName}
          </Link>

          <img
            className="w-40 h-40 object-cover rounded-xl mb-3"
            src={item.categoryImage}
            alt={item.categoryName}
          />

          {/* Heart Button */}
          <button
            onClick={() => handleFavourite(item.categoryName)}
            className="p-2"
          >
            <Heart
              size={28}
              className={`transition-colors ${
                user?.favouriteCategory === item.categoryName
                  ? "fill-red-500 stroke-red-500"
                  : "stroke-white"
              }`}
            />
          </button>
        </div>
      ))}
    </div>
  )
}

export default CategoryPage
