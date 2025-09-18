import { createContext, Dispatch, SetStateAction} from "react";

export interface UserType {
    name: string,
    password: string,
    savedRecipes: string[];
    favouriteCategory: string | null,
    favouriteRecipes?: {
      recipeName: string;
      id: string;
  }[];
}

/*export interface UserContextType {
    user: UserType | null,
    //setUser: (user: UserType) => void
    setUser: (user: UserType | null) => void
}*/

export interface UserContextType {
  user: UserType | null;
  setUser: Dispatch<SetStateAction<UserType | null>>;
}

const UserContext = createContext<UserContextType>({
    user: null,
    setUser: () => { },
});
  
export interface NavigationTypes {
    name:string,
    link:string
}

export interface RecipeListType {
    idMeal: string,
    strMeal: string,
    strMealThumb: string
}

export interface CategoryType {
    categoryName: string,
    categoryImage : string,
    categoryDescription: string
}

export interface RecipeDisplayType {
    mealName: string,
    mealCategory: string,
    mealRegion: string,
    mealInstruction: string,
    mealImage: string,
    mealIngredients: string[]; 
    mealVideo?: string; 
}

export interface MealsType {
    meals: RecipeListType[]
}

