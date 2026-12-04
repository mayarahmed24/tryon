import React from "react";
import { useCart } from "react-use-cart";
import { NavLink } from "react-router-dom";

export default function CartPage() {
  const {
    items,
    updateItemQuantity,
    removeItem,
    totalItems,
    cartTotal,
    totalUniqueItems,
    isEmpty,
    emptyCart,
  } = useCart();

  if (isEmpty) {
    return (
      <div className="container mt-5 pt-5 text-center">
        <h2>Your bag is empty</h2>
        <NavLink to="/shop" className="btn btn-dark mt-3">
          Continue Shopping
        </NavLink>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="row">
        <div className="col-md-10 m-auto my-5 pt-4">
          <h4 className="text-center mb-4">
            Shopping Bag <span className="badge bg-dark">{totalUniqueItems}</span>
          </h4>

          <div className="d-flex justify-content-between mb-3">
            <button onClick={emptyCart} className="btn btn-danger">
              Empty All
            </button>
            <NavLink to="/checkout" className="btn btn-success">
              Proceed to Checkout
            </NavLink>
          </div>

          <table className="table table-bordered align-middle text-center">
            <thead className="table-light">
              <tr>
                <th>Image</th>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Subtotal</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => {
                const imgSrc = item.images?.[0] || item.image || "";
                const productName = item.title || item.name;
                return (
                  <tr key={item.id}>
                    <td>
                      <img
                        src={imgSrc}
                        alt={productName}
                        style={{ height: "80px", width: "80px", objectFit: "contain" }}
                      />
                    </td>
                    <td>{productName}</td>
                    <td>${item.price}</td>
                    <td>{item.quantity}</td>
                    <td>${Math.ceil(item.price * item.quantity)}</td>
                    <td>
                      <button
                        onClick={() => updateItemQuantity(item.id, item.quantity - 1)}
                        className="btn btn-warning btn-sm me-1"
                      >
                        -
                      </button>
                      <button
                        onClick={() => updateItemQuantity(item.id, item.quantity + 1)}
                        className="btn btn-success btn-sm me-1"
                      >
                        +
                      </button>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="btn btn-danger btn-sm"
                      >
                        &times;
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan="3">
                  <strong>Total</strong>
                </td>
                <td>
                  <strong>{totalItems}</strong>
                </td>
                <td>
                  <strong>${Math.ceil(cartTotal)}</strong>
                </td>
                <td>
                  <NavLink to="/checkout" className="btn btn-primary btn-sm">
                    Checkout
                  </NavLink>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}