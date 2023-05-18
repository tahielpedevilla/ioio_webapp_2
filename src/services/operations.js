import { BACKEND_URL_BASE } from "config";

export const getOperationDetail = (operationUuid, accessToken) => {
  return fetch(`${BACKEND_URL_BASE}/operations/${operationUuid}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  }
  );
};

export const getPricesDetail = (
  itemId,
  price,
  unit = 1,
  mode,
  start = null,
  end = null,
  unitary_price = null) => {
  return fetch(`${BACKEND_URL_BASE}/items/${itemId}/quote`, {
    method: "POST",
    body: JSON.stringify({
      price,
      unit,
      mode,
      start,
      end,
      unitary_price
    }),
    headers: {
      "Content-Type": "application/json"
    }
  }
  );
};
