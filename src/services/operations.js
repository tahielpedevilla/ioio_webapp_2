import { BACKEND_URL_BASE } from "config";

export const createOperation = ({ body, accessToken }) => {
  return fetch(`${BACKEND_URL_BASE}/operations`, {
    method: "POST",
    body: JSON.stringify(body),
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`
    }
  }
  );
};
