import React, {
  createContext,
  useEffect,
  useReducer,
} from "react";

export const SavedItemsContext = createContext(null);

const loadSavedItems = () => {
  try {
    const stored = localStorage.getItem("premium_saved_items");
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const savedReducer = (state, action) => {
  switch (action.type) {
    case "SAVE_ITEM": {
      const exists = state.some(
        (item) => item.id === action.payload.id
      );

      return exists ? state : [...state, action.payload];
    }

    case "DELETE_SAVED":
      return state.filter(
        (item) => item.id !== action.payload
      );

    case "CLEAR_SAVED":
      return [];

    default:
      return state;
  }
};

export const SavedItemsProvider = ({ children }) => {
  const [savedItems, dispatchSaved] = useReducer(
    savedReducer,
    undefined,
    loadSavedItems
  );

  useEffect(() => {
    localStorage.setItem(
      "premium_saved_items",
      JSON.stringify(savedItems)
    );
  }, [savedItems]);

  return (
    <SavedItemsContext.Provider
      value={{ savedItems, dispatchSaved }}
    >
      {children}
    </SavedItemsContext.Provider>
  );
};