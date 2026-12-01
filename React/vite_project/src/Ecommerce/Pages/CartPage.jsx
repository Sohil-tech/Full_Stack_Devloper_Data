import React, { useContext } from "react";
import { BasketContext } from "../Context/BasketContext";
import { toast } from "react-toastify";
import OrderSummary from "../Components/OrderSummary";
import StoreNavbar from "../Components/StoreNavbar";

const CartPage = () => {
  const { basket, dispatchBasket } = useContext(BasketContext);

  const changeQuantity = (id, change) => {
    dispatchBasket({
      type: "CHANGE_QUANTITY",
      payload: { id, change },
    });
  };

  const removeProduct = (id) => {
    dispatchBasket({
      type: "REMOVE_ITEM",
      payload: id,
    });

    toast.success("Product removed from your bag.");
  };

  const checkout = () => {
    toast.success("Checkout feature will be available soon!");
  };

  return (
    <main className="container py-4">
      <StoreNavbar />

      <div className="mb-4">
        <span className="text-warning-emphasis small fw-bold">
          YOUR SELECTION
        </span>

        <h1 className="display-5 fw-normal mt-2">
          Shopping Bag
        </h1>

        <p className="text-secondary">
          Review your items before placing your order.
        </p>
      </div>

      {basket.length === 0 ? (
        <div className="border rounded-3 bg-light text-center p-5">
          <div className="display-3 mb-3">🛍</div>
          <h2 className="h4">Your bag is waiting</h2>
          <p className="text-secondary mb-0">
            You haven't added any products yet.
          </p>
        </div>
      ) : (
        <div className="row g-4">
          <section className="col-lg-8">
            <div className="d-flex flex-column gap-3">
              {basket.map((item) => (
                <article
                  className="card border-0 shadow-sm"
                  key={item.id}
                >
                  <div className="card-body">
                    <div className="row align-items-center g-3">
                      <div className="col-4 col-md-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="img-fluid rounded"
                        />
                      </div>

                      <div className="col-8 col-md-5">
                        <span className="text-warning-emphasis small fw-bold">
                          {item.category}
                        </span>

                        <h3 className="h6 mt-2">{item.name}</h3>

                        <p className="text-warning-emphasis fw-bold mb-2">
                          ₹{item.price.toLocaleString("en-IN")}
                        </p>

                        <div className="d-flex align-items-center gap-3">
                          <button
                            className="btn btn-outline-secondary btn-sm"
                            onClick={() => changeQuantity(item.id, -1)}
                          >
                            −
                          </button>

                          <span className="fw-bold">
                            {item.quantity}
                          </span>

                          <button
                            className="btn btn-outline-secondary btn-sm"
                            onClick={() => changeQuantity(item.id, 1)}
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div className="col-12 col-md-4 text-md-end">
                        <strong className="d-block mb-2">
                          ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                        </strong>

                        <button
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => removeProduct(item.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <div className="col-lg-4">
            <OrderSummary
              items={basket}
              onCheckout={checkout}
            />
          </div>
        </div>
      )}
    </main>
  );
};

export default CartPage;