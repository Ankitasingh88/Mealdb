'use client'

import { useUserContext } from "@/utils/contexts"
import { UserContextType } from "@/utils/types"
import Link from "next/link"

const ProfilePage = () => {
  const { user } = useUserContext() as UserContextType

  return (
    <div className="flex flex-col grow items-center justify-start p-20 min-h-screen w-full bg-[url('/background.jpg')] bg-no-repeat bg-cover bg-center">
      
      <h2 className="text-3xl font-sans mb-6 text-black-800 text-center">
        {user?.name}'s profile
      </h2>

      <div className="flex flex-row gap-8 w-full justify-center">
        {/* Favourite Category Box */}
        {user?.favouriteCategory && (
          <div className="bg-green-700 text-white shadow-md rounded-lg p-4 w-80 text-center flex flex-col justify-center items-center">
            <p className="text-white font-bold text-lg mb-2">Favourite Category</p>
            <Link
              className="text-lg font-sans text-blue-200 hover:text-amber-400 transition"
              href={`/category/${user.favouriteCategory}`}
            >
              {user.favouriteCategory}
            </Link>
          </div>
        )}

        {/* Favourite Recipes Box */}
        <div className="bg-green-700 shadow-md rounded-lg p-6 w-96 flex flex-col justify-center items-center">
          <h3 className="text-xl font-bold mb-4 text-white">Favourite Recipes</h3>
          {user && user.favouriteRecipes && user.favouriteRecipes.length > 0 ? (
            <ul className="space-y-2">
              {user.favouriteRecipes.map((recipe) => (
                <li
                  key={recipe.id}
                  className="rounded-md p-2 text-lg font-bold text-black-800 hover:text-amber-400 transition"
                >
                  <Link
                    href={`/recipes/${recipe.id}`}
                    className="text-black-800 hover:text-amber-400 transition"
                  >
                    {recipe.recipeName}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-black-500 font-sans">No favourite recipes yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProfilePage
