// import React from "react";
// import { NavLink } from "react-router-dom";

// const Navigation = () => {
//   const navClass = ({ isActive }) =>
//     `sidebar-link ${isActive ? "sidebar-link-active" : ""}`;

//   return (
//     <nav className="sidebar-navigation">
//       <div className="sidebar-section-title">
//         MAIN MENU
//       </div>

//       <NavLink to="/" end className={navClass}>
//         <span className="nav-icon">⌂</span>
//         <span>Dashboard</span>
//       </NavLink>

//       <div className="sidebar-section-title">
//         DEVOPS LEARNING
//       </div>

//       <NavLink to="/devops" className={navClass}>
//         <span className="nav-icon">🚀</span>
//         <span>DevOps Listing</span>
//       </NavLink>

//       <NavLink to="/devops-search" className={navClass}>
//         <span className="nav-icon">⌕</span>
//         <span>DevOps Search</span>
//       </NavLink>

//       <div className="sidebar-section-title">
//         E-COMMERCE STORE
//       </div>

//       <NavLink to="/products" className={navClass}>
//         <span className="nav-icon">▦</span>
//         <span>All Products</span>
//       </NavLink>

//       <NavLink to="/products/wishlist" className={navClass}>
//         <span className="nav-icon">♡</span>
//         <span>My Wishlist</span>
//       </NavLink>

//       <NavLink to="/products/cart" className={navClass}>
//         <span className="nav-icon">🛍</span>
//         <span>Shopping Cart</span>
//       </NavLink>
//     </nav>
//   );
// };

// export default Navigation;


import React from "react";
import { NavLink } from "react-router-dom";

const Navigation = () => {
  const navClass = ({ isActive }) =>
    `sidebar-link ${isActive ? "sidebar-link-active" : ""}`;

  return (
    <nav className="sidebar-navigation">
      <div className="sidebar-section-title">
        MAIN MENU
      </div>

      <NavLink to="/" end className={navClass}>
        <span className="nav-icon">⌂</span>
        <span>Dashboard</span>
      </NavLink>

      <div className="sidebar-section-title">
        DEVOPS LEARNING
      </div>

      <NavLink to="/devops" className={navClass}>
        <span className="nav-icon">🚀</span>
        <span>DevOps Listing</span>
      </NavLink>

      <NavLink to="/devops-search" className={navClass}>
        <span className="nav-icon">⌕</span>
        <span>DevOps Search</span>
      </NavLink>

      <div className="sidebar-section-title">
        E-COMMERCE STORE
      </div>

      <NavLink to="/products" className={navClass}>
        <span className="nav-icon">▦</span>
        <span>All Products</span>
      </NavLink>
    </nav>
  );
};

export default Navigation;