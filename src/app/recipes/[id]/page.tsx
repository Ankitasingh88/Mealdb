import { API_ENDPOINT } from "@/data/endpoint";
import { RecipeDisplayType } from "@/utils/types";

const RecipeDetail  = async ({params}: {params : Promise < {id : string}>}) => {
 
  const {id} = await params;

     const response = await fetch(`${API_ENDPOINT}lookup.php?i=${id}`)
                  const data = await response.json()
                  console.log(data);
                  const recipeList:RecipeDisplayType[] = data.meals.map((item:any) => ({
                    mealName: item.strMeal,
                    mealCategory: item.strCategory,
                    mealRegion: item.strArea,
                    mealImage: item.strMealThumb,
                    mealInstruction: item.strInstructions,
                    mealVideo: item.strYoutube
                  }))
                  console.log(recipeList);

    return(
        <>
        <div className="bg-gray-800 ">
        <h2 className="text-2xl font-bold text-center my-6 bg-amber-100">Recipe Detail</h2>
         
         {recipeList.map((item,index) => (
            <div key={index} className="max-w-3xl mx-auto bg-green-800 p-6 rounded-xl shadow-lg mb-8">
                <h3 className="text-xl font-bold text-white mb-4 text-center">{item.mealName}</h3>
                <img src={item.mealImage} alt={item.mealName} className="w-full max-w-md mx-auto rounded-lg shadow-md mb-4"/>
                <p className="text-shadow-gray-300 text-center">
                   <span className="font-medium text-amber-300"> Category : </span>
                  {item.mealCategory}
                </p>

                <p className="text-gray-300 text-center mb-2"> 
                   <span className="font-medium text-amber-200">Region:</span> {item.mealRegion}</p>
                <h4 className="text-lg font-semibold text-white mb-2">
                Instructions:
                </h4>
                <p className="text-gray-200 mb-4">{item.mealInstruction}</p>

                {item.mealVideo && (
               <div className="aspect-w-16 aspect-h-9">
               <iframe
                src={`https://www.youtube.com/embed/${item.mealVideo.split("v=")[1]}`}
                title={item.mealName}
                allowFullScreen
                className="w-full h-64 rounded-lg shadow-md"
              ></iframe>
            </div>
          )}
           
            </div>
         ))}
         </div>
        </>
    )
}

export default RecipeDetail;