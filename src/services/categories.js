import { BACKEND_URL_BASE } from "config";

export const getCategories = () => {
  return fetch(`${BACKEND_URL_BASE}/categories`).then((response) =>
    response.json()
  );
};
