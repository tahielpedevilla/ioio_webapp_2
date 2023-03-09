import { getCategories } from "@/services/categories";
import React, { useState } from "react";

export const CategoriesContext = React.createContext({
  categories: []
});

export const CategoriesWrapper = ({ children }) => {
  const [categories, setCategories] = useState();

  getCategories().then((result) => { setCategories(result); });

  return (
    <CategoriesContext.Provider value={{ categories }}>
      {children}
    </CategoriesContext.Provider>
  );
};

export function useCategoriesContext () {
  return React.useContext(CategoriesContext);
}
