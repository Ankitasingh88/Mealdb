import CategoryRecipe from "@/components/CategoryRecipe";
import { API_ENDPOINT } from "@/data/endpoint";
import { MealsType, RecipeListType } from "@/utils/types";

const CategoryName = async ({params}: {params :Promise <{categoryname: string}> }) => {
    const {categoryname} = await params;
    
          const response = await fetch(`${API_ENDPOINT}filter.php?c=${categoryname}`)
          const data = await response.json()
          const mealsData: MealsType = data         
          console.log(data)
    return(
       
        <div>  
          {mealsData && mealsData.meals.map((item,index) => 
          <CategoryRecipe key={index} {...item} /> )}
        </div>
    )
}

export default CategoryName

