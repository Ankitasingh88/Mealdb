'use client'
import { useUserContext } from "@/utils/contexts";
import { UserContextType } from "@/utils/types";

export default function Home() {
  const {user} =  useUserContext() as UserContextType;
  if(user) console.log("User is: " + user.name)

  return (
    <div className="bg-[url('/background3.jpg')] bg-no-repeat bg-cover bg-center font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20  ">  
     <p></p> 
      <div className="text-center">
      <h2 className="text-7xl text-black font-(family-name:--font-style-script)">Welcome {user ?.name}!</h2>
      <h3 className="text-4xl">This Site Finding Various Variety Of Food With Recipes, So Enjoy!!</h3>
    </div>
    
    </div>
);
}
