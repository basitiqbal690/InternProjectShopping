import React, { useEffect, useState, useContext, useRef } from "react";
import axios from "axios";
import { CartContext } from "../../context/CartContext";
import Button from "../components/Button";

const Products = () => {
  const [data, setData] = useState([]);
  const { addToCart } = useContext(CartContext);
  const contentRefs = useRef({}); // store refs for each product

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((response) => setData(response.data))
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  const handleMouseEnter = (id) => {
    const el = contentRefs.current[id];
    if (el && el.scrollHeight > el.clientHeight) {
      el.style.overflowY = "auto";
    }
  };

  const handleMouseLeave = (id) => {
    const el = contentRefs.current[id];
    if (el) {
      el.style.overflowY = "hidden";
    }
  };

  return (
    <>
      {/* Search Input */}
      <div className="w-full flex justify-center mt-4 mb-4">
        <input
          type="text"
          placeholder="Search products..."
          className="w-full max-w-6xl px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
        />
      </div>

      <h1 className="text-center bg-amber-500 p-4 text-2xl font-bold">
        Wanna buy Something?
      </h1>

      <div className="bg-gray-100 p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {data.map((values) => (
            <div
              key={values.id}
              className="group relative bg-white rounded-2xl shadow-lg p-6 flex flex-col justify-between transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              onMouseEnter={() => handleMouseEnter(values.id)}
              onMouseLeave={() => handleMouseLeave(values.id)}
            >
              {/* Product Image */}
              <img
                src={values.image}
                alt={values.title}
                className="w-40 h-40 mx-auto object-contain mb-4"
              />

              {/* Title & Description */}
              <div
                ref={(el) => (contentRefs.current[values.id] = el)}
                className="max-h-24 overflow-hidden transition-all duration-300"
              >
                <h1 className="text-lg font-semibold text-gray-800 text-center mb-2 line-clamp-1 group-hover:line-clamp-none transition-all duration-300">
                  {values.title}
                </h1>
                <p className="text-gray-600 text-sm text-center line-clamp-3 group-hover:line-clamp-none transition-all duration-300">
                  {values.description}
                </p>
              </div>

              {/* Buttons */}
              <div className="mt-auto flex justify-center gap-4 pt-4">
                <Button product={values} addToCart={addToCart} />
                <button className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-600 transition">
                  ${values.price}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Products;
