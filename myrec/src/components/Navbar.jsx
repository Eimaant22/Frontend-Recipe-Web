import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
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

  return (
    <div className="m-5 w-full">
      <h2 className="lg:ml-3 ml-2 mb-3 font-semibold text-white lg:text-3xl text-2xl w-auto">Categories</h2>
      {/* Responsive grid: 1 column on small/medium screens, 2 columns on large screens */}
      <ul className="grid grid-cols-2  md:grid-cols-1 gap-4">
        {Maindata.map((item) => (
          <li key={item.idCategory}>
            <div className="bg-amber-600 w-[14rem] md:w-[7rem] lg:w-[10rem] text-md shadow-sm rounded-md text-gray-900 p-3">
              <Link to={`/categories/${item.idCategory}`}>
                {item.strCategory}
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Navbar;
