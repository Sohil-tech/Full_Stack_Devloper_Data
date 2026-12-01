import React, { useContext } from "react";
import { BasketContext } from "../Context/BasketContext";
import { SavedItemsContext } from "../Context/SavedItemsContext";
import { toast } from "react-toastify";

const ProductCard = ({ product }) => {
  const { basket, dispatchBasket } = useContext(BasketContext);
  const { savedItems, dispatchSaved } = useContext(SavedItemsContext);

  const isSaved = savedItems.some(
    (item) => item.id === product.id
  );

  const addToBasket = () => {
    dispatchBasket({
      type: "ADD_ITEM",
      payload: product,
    });

    toast.success("Product added to your bag!");
  };

  const saveProduct = () => {
    if (isSaved) {
      toast.info("This product is already in your wishlist.");
      return;
    }

    dispatchSaved({
      type: "SAVE_ITEM",
      payload: product,
    });

    toast.success("Added to your wishlist!");
  };

  return (
    <article className="card h-100 border-0 shadow-sm">
      <div className="position-relative bg-light">
        <img
          src={product.image}
          alt={product.name}
          className="card-img-top w-100"
          style={{ height: "220px", objectFit: "cover" }}
        />

        <button
          className={`btn btn-light rounded-circle position-absolute top-0 end-0 m-2 ${
            isSaved ? "text-danger" : "text-dark"
          }`}
          onClick={saveProduct}
          aria-label="Add to wishlist"
        >
          {isSaved ? "♥" : "♡"}
        </button>

        <span className="badge bg-light text-dark position-absolute bottom-0 start-0 m-2">
          {product.category}
        </span>
      </div>

      <div className="card-body d-flex flex-column">
        <h3 className="h6 fw-bold">{product.name}</h3>

        <p className="text-secondary small flex-grow-1">
          {product.description}
        </p>

        <div className="d-flex justify-content-between align-items-center gap-2 mt-3">
          <strong className="text-warning-emphasis">
            ₹{product.price.toLocaleString("en-IN")}
          </strong>

          <button
            className="btn btn-dark btn-sm"
            onClick={addToBasket}
          >
            Add to Bag
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;