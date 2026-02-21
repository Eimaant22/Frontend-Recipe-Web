import React from "react";
const Hero = () => {
  return (
    <>
      <div className="p-2 w-[100vw] h-[100vh]">
        <div className="mx-2 my-2 w-[75rem] h-[95%]  object-cover translate-x-[1.5rem]">
          <img
            src="https://images.pexels.com/photos/349609/pexels-photo-349609.jpeg?auto=compress&cs=tinysrgb&w=600"
            alt="photo"
            className="w-[100%] h-[100%] rounded-md"
          />
        </div>
        <div className="flex flex-col justify-center items-center font-mono font-semibold text-3xl sm:text-6xl text-gray-900 z-[10] transform translate-y-[-23rem] gap-5">
          <p className="sm:translate-x-[-5rem]"> Chefs</p>
          <p className="sm:translate-x-[4rem]">Academy</p>
          <p className="sm:translate-x-[-3rem]">Secrets</p>
        </div>
      </div>
    </>
  );
};
export default Hero;
