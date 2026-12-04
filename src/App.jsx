import React from "react";
import { BrowserRouter, Routes, Route, Navigate, NavLink } from "react-router-dom";
import { CartProvider, useCart } from "react-use-cart";
import CartPage from "./Cart/CartPage";
import CheckoutPage from "./Checkout/CheckoutPage";

function TestBar() {
  const { addItem } = useCart();

  return (
    <div className="bg-light border-bottom p-2 text-center">
      <button
        type="button"
        className="btn btn-outline-dark btn-sm me-2"
        onClick={() =>
          addItem({
            id: "g1",
            name: "Round Sunglasses",
            price: 120,
            image: "https://via.placeholder.com/80?text=Glasses",
          })
        }
      >
        + Add Sample Glasses
      </button>

      <NavLink to="/cart" className="btn btn-dark btn-sm me-2">
        Cart
      </NavLink>

      <NavLink to="/checkout" className="btn btn-secondary btn-sm">
        Checkout
      </NavLink>
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <TestBar />
        <Routes>
          <Route path="/" element={<Navigate to="/cart" replace />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="*" element={<CartPage />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}