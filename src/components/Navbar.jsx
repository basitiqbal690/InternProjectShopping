import React from "react";
import { Link } from "react-router-dom";
import image from "../assets/shopping-img.jpg";

const Navbar = () => {
  return (
    <>
      <nav className="bg-gray-300 shadow-md px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/home" className="text-2xl font-bold text-amber-500">Intern</Link>

          <ul className="flex gap-6 text-lg font-medium">
            <li>
              <Link to="/home" className="hover:text-amber-500 transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/products" className="hover:text-amber-500 transition">
                Products
              </Link>
            </li>
            <li>
              <Link to="/collection" className="hover:text-amber-500 transition">
                Collection
              </Link>
            </li>
            <li>
              <Link to="/cart" className="hover:text-amber-500 transition">
                Carts
              </Link>
            </li>
          </ul>
        </div>
      </nav>
      <div className="relative w-full">
  
</div>

    </>
  );
};

export default Navbar;
