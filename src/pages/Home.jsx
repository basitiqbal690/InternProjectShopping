import React from "react";
import { Link } from "react-router-dom";
// import image from "../assets/shopping-img.jpg";

const Home = () => {
  return (
    <>
      <div className="relative w-full">
  {/* Background Image */}
  <img
    src="https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
    alt="notFound"
    className="w-340 h-117 object-cover"
  />

  {/* Overlay Content (centered text + button) */}
  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
    <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 drop-shadow-lg">
      Welcome to our store
    </h1>

    <Link to="/products"
      className="bg-red-500 text-white px-6 py-3 rounded-lg shadow-md hover:bg-red-600 transition"
    >Shop Now</Link>
   
  </div>
</div>

    </>
  );
};

export default Home;
