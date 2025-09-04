// src/App.js
import React from "react";
import Navbar from "./components/Navbar";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Collection from "./pages/Collection";
import Cart from "./pages/Cart";
import Footer from "./components/Footer";
import Electronics from "./pages/Electronics";
import { CartProvider } from "../context/CartContext";
import 'react-toastify/dist/ReactToastify.css';
import {ToastContainer } from "react-toastify";

const App = () => {
  return (
    <>
    <CartProvider>
      <Navbar />
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/electronics" element={<Electronics />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
      <Footer />
    </CartProvider>

    <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
      </>
  );
};

export default App;
