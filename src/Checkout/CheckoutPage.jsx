import React, { useState } from "react";
import { useCart } from "react-use-cart";
import { NavLink } from "react-router-dom";

export default function CheckoutPage() {
  const { items, cartTotal, totalItems, emptyCart, isEmpty } = useCart();
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    paymentMethod: "cash",
  });
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.phone.trim() || !formData.address.trim()) {
      alert("Please fill in your name, phone, and address.");
      return;
    }
    emptyCart();
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className="container mt-5 pt-5 text-center">
        <div className="alert alert-success p-4">
          <h3>Order Confirmed!</h3>
          <p className="mb-3">Thank you, {formData.fullName}. Your order has been placed.</p>
          <NavLink to="/cart" className="btn btn-dark">
            Back to Bag
          </NavLink>
        </div>
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="container mt-5 pt-5 text-center">
        <h3>Your bag is empty</h3>
        <NavLink to="/cart" className="btn btn-dark mt-3">
          Go to Bag
        </NavLink>
      </div>
    );
  }

  return (
    <div className="container my-5 pt-4">
      <div className="row g-4">
        <div className="col-md-7">
          <h4 className="mb-3">Shipping & Payment</h4>
          <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                name="fullName"
                className="form-control"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter full name"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Phone</label>
              <input
                type="text"
                name="phone"
                className="form-control"
                value={formData.phone}
                onChange={handleChange}
                placeholder="01xxxxxxxxx"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Address</label>
              <textarea
                name="address"
                className="form-control"
                rows="3"
                value={formData.address}
                onChange={handleChange}
                placeholder="Street, building, city"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Payment Method</label>
              <select
                name="paymentMethod"
                className="form-select"
                value={formData.paymentMethod}
                onChange={handleChange}
              >
                <option value="cash">Cash on Delivery</option>
                <option value="card">Card</option>
              </select>
            </div>

            <button type="submit" className="btn btn-success w-100">
              Confirm Order (${Math.ceil(cartTotal)})
            </button>
          </form>
        </div>

        <div className="col-md-5">
          <h4 className="mb-3">Order Summary ({totalItems} items)</h4>
          <div className="card p-4 shadow-sm">
            {items.map((item) => (
              <div key={item.id} className="d-flex justify-content-between mb-2">
                <span>
                  {item.title || item.name} &times; {item.quantity}
                </span>
                <strong>${Math.ceil(item.price * item.quantity)}</strong>
              </div>
            ))}
            <hr />
            <div className="d-flex justify-content-between fs-5">
              <strong>Total</strong>
              <strong>${Math.ceil(cartTotal)}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}