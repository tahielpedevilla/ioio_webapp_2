import { BACKEND_URL_BASE } from "config";

export const createOperation = (itemUuid, body, accessToken) => {
  return fetch(`${BACKEND_URL_BASE}/public_items/${itemUuid}/request`, {
    method: "POST",
    body: JSON.stringify(body),
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`
    }
  }
  );
};
