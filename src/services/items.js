import { BACKEND_URL_BASE } from "config";

export const getItemByUuid = (uuid, accesstoken) => {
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
