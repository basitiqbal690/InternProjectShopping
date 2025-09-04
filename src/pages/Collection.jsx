import React, { useState } from "react";
import Electronics from "./Electronics";
import Jewelery from "./Jewelery";
import MenCollection from "./MenCollection";
import WoMenCollection from "./WoMenCollection";

const Collection = () => {
  const [activeCategory, setActiveCategory] = useState("electronics");

  return (
    <div>
      <h1 className="text-center bg-amber-500 p-4 text-2xl font-bold">
        Available Categories
      </h1>

      {/* Navigation Menu */}
      <ul className="flex gap-6 text-lg font-medium justify-between m-2">
        <li>
          <button
            onClick={() => setActiveCategory("electronics")}
            className="hover:text-blue-500 transition"
          >
            ELECTRONICS
          </button>
        </li>
        <li>
          <button
            onClick={() => setActiveCategory("products")}
            className="hover:text-blue-500 transition"
          >
            JEWELERY
          </button>
        </li>
        <li>
          <button
            onClick={() => setActiveCategory("collection")}
            className="hover:text-blue-500 transition"
          >
            MEN'S CLOTHING
          </button>
        </li>
        <li>
          <button
            onClick={() => setActiveCategory("cart")}
            className="hover:text-blue-500 transition"
          >
            WOMEN CLOTHING
          </button>
        </li>
      </ul>

      {/* ✅ Dynamic Content Display */}
      <div className="mt-6 p-6 bg-gray-100 rounded-lg shadow-md">
        {activeCategory === "electronics" && (
          <div>
            <Electronics/>
          </div>
        )}
        {activeCategory === "products" && (
          <div>
            <Jewelery/>
          </div>
        )}
        {activeCategory === "collection" && (
          <div>
            <MenCollection/>
          </div>
        )}
        {activeCategory === "cart" && (
          <div>
            <WoMenCollection/>
          </div>
        )}
      </div>
    </div>
  );
};

export default Collection;
