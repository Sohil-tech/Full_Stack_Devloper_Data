import React, { useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { BasketContext } from "../Context/BasketContext";
import { SavedItemsContext } from "../Context/SavedItemsContext";

const StoreNavbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { basket } = useContext(BasketContext);
  const { savedItems } = useContext(SavedItemsContext);

  const cartCount = basket.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const links = [
    {
      label: "Discover",
      icon: "⌂",
      path: "/products",
      active: location.pathname === "/products",
    },
    {
      label: "Wishlist",
      icon: "♡",
      path: "/products/wishlist",
      count: savedItems.length,
      active: location.pathname === "/products/wishlist",
    },
    {
      label: "My Bag",
      icon: "🛍",
      path: "/products/cart",
      count: cartCount,
      active: location.pathname === "/products/cart",
    },
  ];

  return (
    <header className="navbar navbar-expand-md navbar-dark bg-dark rounded-3 px-3 py-3 mb-4">
      <div
        className="navbar-brand d-flex align-items-center gap-2 text-warning fw-bold"
        role="button"
        onClick={() => navigate("/products")}
      >
        <span className="border border-warning rounded-circle d-flex align-items-center justify-content-center"
          style={{ width: "38px", height: "38px" }}
        >
          L
        </span>

        <span className="fs-5">LUXORA</span>
      </div>

      <nav className="d-flex flex-wrap align-items-center gap-2 ms-auto">
        {links.map((link) => (
          <button
            key={link.path}
            className={`btn btn-sm d-flex align-items-center gap-2 ${
              link.active
                ? "btn-warning text-dark"
                : "btn-outline-light"
            }`}
            onClick={() => navigate(link.path)}
          >
            <span>{link.icon}</span>

            {link.label}

            {link.count !== undefined && (
              <span className="badge rounded-pill bg-secondary">
                {link.count}
              </span>
            )}
          </button>
        ))}
      </nav>
    </header>
  );
};

export default StoreNavbar;