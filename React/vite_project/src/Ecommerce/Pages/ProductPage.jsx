import React from "react";
import { useNavigate } from "react-router-dom";
import { inventory } from "../Data/inventory";
import ProductCard from "../Components/ProductCard";
import StoreNavbar from "../Components/StoreNavbar";

const ProductPage = () => {
  const navigate = useNavigate();

  return (
    <main className="container py-4">
      <StoreNavbar />

      <section className="bg-dark text-white rounded-3 p-4 p-md-5">
        <div className="row align-items-center">
          <div className="col-md-8">
            <span className="text-warning small fw-bold">
              THE PREMIUM COLLECTION
            </span>

            <h1 className="display-4 fw-normal mt-3">
              Style that speaks
              <br />
              without saying.
            </h1>

            <p className="text-light opacity-75 mt-3">
              Explore carefully selected products for your everyday life.
            </p>

            <div className="d-flex flex-wrap gap-3 mt-4">
              <button
                className="btn btn-warning"
                onClick={() => navigate("/products/cart")}
              >
                🛒 My Cart
              </button>

              <button
                className="btn btn-outline-warning"
                onClick={() => navigate("/products/wishlist")}
              >
                ♡ My Wishlist
              </button>
            </div>
          </div>

          <div className="col-md-4 text-center mt-4 mt-md-0">
            <div className="border border-warning rounded-circle d-inline-flex flex-column align-items-center justify-content-center text-warning"
              style={{ width: "150px", height: "150px" }}
            >
              <span className="display-3">✦</span>
              <small className="fw-bold">CURATED FOR YOU</small>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-5">
        <div className="d-flex justify-content-between align-items-end mb-4">
          <div>
            <span className="text-warning-emphasis small fw-bold">
              OUR SELECTION
            </span>

            <h2 className="h2 mt-2">Featured Products</h2>
          </div>

          <span className="text-secondary small">
            {inventory.length} Products
          </span>
        </div>

        <div className="row g-4">
          {inventory.map((product) => (
            <div className="col-12 col-sm-6 col-lg-4 col-xl-3" key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default ProductPage;