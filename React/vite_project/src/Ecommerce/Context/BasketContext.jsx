
import React, {
    createContext,
    useReducer
} from "react";

// Create Basket Context
export const BasketContext = createContext(null);

// Initial State
const initialState = {
    basket: []
};

// Basket Reducer
const basketReducer = (state, action) => {

    switch (action.type) {

        case "ADD_ITEM": {

            const existingItem = state.basket.find(
                (item) => item.id === action.payload.id
            );

            if (existingItem) {
                return {
                    ...state,
                    basket: state.basket.map((item) =>
                        item.id === action.payload.id
                            ? {
                                ...item,
                                quantity: item.quantity + 1
                            }
                            : item
                    )
                };
            }

            return {
                ...state,
                basket: [
                    ...state.basket,
                    {
                        ...action.payload,
                        quantity: 1
                    }
                ]
            };
        }

        case "CHANGE_QUANTITY":
            return {
                ...state,
                basket: state.basket.map((item) =>
                    item.id === action.payload.id
                        ? {
                            ...item,
                            quantity: Math.max(
                                1,
                                item.quantity + action.payload.change
                            )
                        }
                        : item
                )
            };

        case "REMOVE_ITEM":
            return {
                ...state,
                basket: state.basket.filter(
                    (item) => item.id !== action.payload
                )
            };

        case "CLEAR_BASKET":
            return {
                ...state,
                basket: []
            };

        default:
            return state;
    }

};

// Basket Provider
export const BasketProvider = ({ children }) => {

    const [state, dispatchBasket] = useReducer(
        basketReducer,
        initialState
    );

    return (
        <BasketContext.Provider
            value={{
                basket: state.basket,
                dispatchBasket
            }}
        >
            {children}
        </BasketContext.Provider>
    );

};

export default BasketProvider;
