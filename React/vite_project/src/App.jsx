import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./App.css";

// Main Layout
import RootLayout from "./RootLayout/RootLayout";

// DevOps Components
import DevOpsDetails from "./components/DevOpsDetails";
import DevOpsSearch from "./components/DevOpsSearch";
import DevOpsListing from "./components/DevOpsListing";

// E-commerce Context API Providers
import { BasketProvider } from "./Ecommerce/Context/BasketContext";
import { SavedItemsProvider } from "./Ecommerce/Context/SavedItemsContext";

// E-commerce Pages
import ProductPage from "./Ecommerce/Pages/ProductPage";
import CartPage from "./Ecommerce/Pages/CartPage";
import WishlistPage from "./Ecommerce/Pages/WishlistPage";

function App() {
  return (
    <SavedItemsProvider>
      <BasketProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<RootLayout />}>

              {/* DEVOPS ROUTES */}
              <Route index element={<DevOpsListing />} />

              <Route
                path="devops"
                element={<DevOpsListing />}
              />

              <Route
                path="devops/:moduleId"
                element={<DevOpsDetails />}
              />

              <Route
                path="devops-search"
                element={<DevOpsSearch />}
              />

              {/* E-COMMERCE ROUTES */}
              <Route
                path="products"
                element={<ProductPage />}
              />

              <Route
                path="products/cart"
                element={<CartPage />}
              />

              <Route
                path="products/wishlist"
                element={<WishlistPage />}
              />

              {/* 404 PAGE */}
              <Route
                path="*"
                element={
                  <div className="text-center p-5">
                    <h2>404 - Page Not Found!</h2>
                    <p>Requested page does not exist.</p>
                  </div>
                }
              />

            </Route>
          </Routes>
        </BrowserRouter>
      </BasketProvider>
    </SavedItemsProvider>
  );
}

export default App;