import React, { useContext } from "react";
import { SavedItemsContext } from "../Context/SavedItemsContext";
import { BasketContext } from "../Context/BasketContext";
import { toast } from "react-toastify";
import StoreNavbar from "../Components/StoreNavbar";

const WishlistPage = () => {
  const { savedItems, dispatchSaved } = useContext(SavedItemsContext);
  const { dispatchBasket } = useContext(BasketContext);

  const removeSaved = (id) => {
    dispatchSaved({
      type: "DELETE_SAVED",
      payload: id,
    });

    toast.info("Removed from wishlist.");
  };

  const moveToBag = (product) => {
    dispatchBasket({
      type: "ADD_ITEM",
      payload: product,
    });

    dispatchSaved({
      type: "DELETE_SAVED",
      payload: product.id,
    });

    toast.success("Product moved to your bag!");
  };

  return (
    <main className="container py-4">
      <StoreNavbar />

      <div className="mb-4">
        <span className="text-warning-emphasis small fw-bold">
          YOUR PERSONAL COLLECTION
        </span>

        <h1 className="display-5 fw-normal mt-2">
          Saved Favourites
        </h1>

        <p className="text-secondary">
          All the things you love, together in one place.
        </p>
      </div>

      {savedItems.length === 0 ? (
        <div className="border rounded-3 bg-light text-center p-5">
          <span className="display-3">♡</span>

          <h2 className="h4 mt-3">
            Your wishlist is empty
          </h2>

          <p className="text-secondary mb-0">
            Save products you love and find them here.
          </p>
        </div>
      ) : (
        <div className="row g-4">
          {savedItems.map((product) => (
            <div className="col-12 col-sm-6 col-lg-4 col-xl-3" key={product.id}>
              <article className="card h-100 border-0 shadow-sm">
                <img
                  src={product.image}
                  alt={product.name}
                  className="card-img-top"
                  style={{ height: "190px", objectFit: "cover" }}
                />

                <div className="card-body d-flex flex-column">
                  <span className="text-warning-emphasis small fw-bold">
                    {product.category}
                  </span>

                  <h3 className="h6 mt-2">
                    {product.name}
                  </h3>

                  <strong className="text-warning-emphasis my-2">
                    ₹{product.price.toLocaleString("en-IN")}
                  </strong>

                  <div className="d-flex gap-2 mt-auto pt-3">
                    <button
                      className="btn btn-dark btn-sm flex-grow-1"
                      onClick={() => moveToBag(product)}
                    >
                      Move to Bag
                    </button>

                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => removeSaved(product.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      )}
    </main>
  );
};

export default WishlistPage;