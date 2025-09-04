import React, { useContext, useState, useEffect } from "react";
import { CartContext } from "../../context/CartContext";
import { toast } from "react-toastify";

const Cart = () => {
  const { cart, removeFromCart } = useContext(CartContext);

  const [quantities, setQuantities] = useState({});

  // Sync quantities with cart whenever cart changes
  useEffect(() => {
    const initialQuantities = cart.reduce((acc, item) => {
      acc[item.id] = item.quantity || 1;
      return acc;
    }, {});
    setQuantities(initialQuantities);
  }, [cart]);

  const incrementQty = (id) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: prev[id] + 1,
    }));
  };

  const decrementQty = (id) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: prev[id] > 1 ? prev[id] - 1 : 1,
    }));
  };

  const handleInputChange = (id, value) => {
    const num = parseInt(value, 10);
    setQuantities((prev) => ({
      ...prev,
      [id]: !isNaN(num) && num > 0 ? num : 1,
    }));
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * (quantities[item.id] || 1),
    0
  );

  return (
    <div className="bg-gray-100 p-8 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Your Shopping Cart</h1>

      {cart.length === 0 ? (
        <p className="text-gray-600">Your cart is empty 🛒</p>
      ) : (
        <>
          <div className="space-y-6">
            {cart.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl shadow-md p-6 flex items-center relative"
              >
                <button
                  onClick={() => {
                    removeFromCart(item.id); // remove from cart
                    toast.error("Removed from list"); // show toast
                  }}
                  className="absolute top-4 right-4 text-red-500 hover:text-red-700"
                >
                  ✕
                </button>

                <img
                  src={item.image}
                  alt={item.title}
                  className="w-32 h-32 object-contain"
                />

                <div className="ml-6 flex-1">
                  <h1 className="text-lg font-semibold text-gray-800">
                    {item.title}
                  </h1>
                  <p className="text-blue-600 font-bold text-lg mt-2">
                    ${item.price}
                  </p>

                  <div className="flex items-center mt-4 space-x-3">
                    <button
                      onClick={() => decrementQty(item.id)}
                      className="px-3 py-1 bg-gray-200 rounded-lg hover:bg-gray-300"
                    >
                      -
                    </button>

                    <input
                      type="number"
                      value={quantities[item.id] || 1}
                      onChange={(e) =>
                        handleInputChange(item.id, e.target.value)
                      }
                      className="w-16 text-center border rounded-md"
                      min={1}
                    />

                    <button
                      onClick={() => incrementQty(item.id)}
                      className="px-3 py-1 bg-gray-200 rounded-lg hover:bg-gray-300"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <h1 className="text-2xl font-bold text-right mt-8">
            Total: ${total.toFixed(2)}
          </h1>
        </>
      )}
    </div>
  );
};

export default Cart;
