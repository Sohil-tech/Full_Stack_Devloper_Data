// import React from "react";

// const OrderSummary = ({ items, onCheckout }) => {
//   const subtotal = items.reduce(
//     (total, item) => total + item.price * item.quantity,
//     0
//   );

//   const shipping = items.length > 0 ? 99 : 0;
//   const vat = subtotal * 0.05;
//   const grandTotal = subtotal + shipping + vat;

//   return (
//     <aside className="order-summary">
//       <h2>Order Details</h2>

//       <div className="summary-line">
//         <span>Subtotal</span>
//         <span>₹{subtotal.toFixed(2)}</span>
//       </div>

//       <div className="summary-line">
//         <span>Delivery Fee</span>
//         <span>₹{shipping.toFixed(2)}</span>
//       </div>

//       <div className="summary-line">
//         <span>VAT (5%)</span>
//         <span>₹{vat.toFixed(2)}</span>
//       </div>

//       <div className="summary-total">
//         <span>Total Amount</span>
//         <strong>₹{grandTotal.toFixed(2)}</strong>
//       </div>

//       <button
//         className="checkout-button"
//         disabled={items.length === 0}
//         onClick={onCheckout}
//       >
//         Continue to Checkout
//       </button>

//       <p className="secure-note">✦ Secure shopping experience</p>
//     </aside>
//   );
// };

// export default OrderSummary;


import React from "react";

const OrderSummary = ({ items, onCheckout }) => {
  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shipping = items.length > 0 ? 99 : 0;
  const vat = subtotal * 0.05;
  const grandTotal = subtotal + shipping + vat;

  return (
    <aside className="card shadow-sm border-0 bg-light p-4">
      <h2 className="h4 mb-4">Order Details</h2>

      <div className="d-flex justify-content-between mb-3">
        <span className="text-secondary">Subtotal</span>
        <span>₹{subtotal.toFixed(2)}</span>
      </div>

      <div className="d-flex justify-content-between mb-3">
        <span className="text-secondary">Delivery Fee</span>
        <span>₹{shipping.toFixed(2)}</span>
      </div>

      <div className="d-flex justify-content-between mb-3">
        <span className="text-secondary">VAT (5%)</span>
        <span>₹{vat.toFixed(2)}</span>
      </div>

      <hr />

      <div className="d-flex justify-content-between fw-bold fs-5 mb-4">
        <span>Total Amount</span>
        <strong className="text-warning-emphasis">
          ₹{grandTotal.toFixed(2)}
        </strong>
      </div>

      <button
        className="btn btn-dark w-100 py-2"
        disabled={items.length === 0}
        onClick={onCheckout}
      >
        Continue to Checkout
      </button>

      <p className="text-center text-secondary small mt-3 mb-0">
        ✦ Secure shopping experience
      </p>
    </aside>
  );
};

export default OrderSummary;