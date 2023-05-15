import { BACKEND_URL_BASE } from "config";

export const getItemByUuid = (uuid) => {
  return fetch(`${BACKEND_URL_BASE}/public_items/${uuid}`);
};

export const addItemToBasket = (basketId, itemUuid, accessToken) => {
  return fetch(`${BACKEND_URL_BASE}/baskets/${basketId}`, {
    method: "PATCH",
    body: JSON.stringify({ item_add: itemUuid.replaceAll("[^a-zA-Z]", "") }),
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`
    }
  }
  );
};

export const createItemReview = (body, accessToken) => {
  return fetch(`${BACKEND_URL_BASE}/reviews`, {
    method: "POST",
    body: JSON.stringify(body),
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`
    }
  }
  );
};

export const getItemReviews = (itemUuid, page) => {
  return fetch(`${BACKEND_URL_BASE}/reviews?target=item_${itemUuid.replaceAll("[^a-zA-Z]", "")}&page=${page ?? "1"}`);
};

export const createItem = (formData, accessToken) => {
  return fetch(`${BACKEND_URL_BASE}/item_image`, {
    method: "POST",
    body: formData,
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  }
  );
};
