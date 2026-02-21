import Navbar from "./Navbar";
import CardBox from "../CardBox";

import { Route, Routes } from 'react-router-dom';
import React, { useEffect, useState } from "react";
import RecipeDetail from "./RecipeDetail";

{/*menu is displaying navbar and cardbox in flex */}
const Menu=()=>{
    const [Maindata, setData] = useState([]);
   
      const Fetchdata = async () => {
        const url1 = "https://www.themealdb.com/api/json/v1/1/categories.php";
        const response = await fetch(url1);
        const result = await response.json();
        setData(result.categories);
      };
    
      useEffect(() => {
        Fetchdata();
      }, []);
    return(
       <div className="w-[100%] h-[100%] mt-5 px-5">
        <div className="flex md:flex-row flex-col  gap-3 items-start">
            <div className="md:w-[20vw] w-[100vw] h-[100%] bg-amber-200 rounded-md">
<Navbar/>
            </div>
<div className="bg-white p-4 w-full rounded-md h-[59rem] overflow-scroll">
 <Routes>
        {Maindata.map((item) => (
          <Route
            key={item.idCategory}
            path={`/categories/${item.idCategory}`}
            element={<CardBox category={item.strCategory} />}
          />
        ))}
        
      </Routes> 
      {/*recipe ki routing bhi osi container me kradi hai instead of app */}
       <Routes>
      <Route path="/recipe/:id" element={<RecipeDetail/>} />
      </Routes>

</div>


        </div>
       </div>
    )

}
export default Menu



