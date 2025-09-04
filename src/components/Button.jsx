import React, { useState } from "react";
import { toast } from "react-toastify";

const Button = ({ product, addToCart }) => {
  const [btn, setBtn] = useState(false);

  const handleButton = () => {
    addToCart(product); // ✅ add product to cart
    setBtn(true);

    setTimeout(() => {
      setBtn(false);
    }, 1000);

    toast.success("Added to cart!");
  };

  return (
    <>
      <button
        className={`px-4 py-2 rounded-lg shadow-md transition 
        ${
          btn
            ? "bg-green-600 text-black hover:bg-green-700"
            : "bg-amber-400 text-white hover:bg-amber-500"
        }`}
        onClick={handleButton}
      >
        {btn ? "Buy ✅" : "Buy ?"}
      </button>

    </>
  );
};

export default Button;
