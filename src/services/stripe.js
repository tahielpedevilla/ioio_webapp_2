import { BACKEND_URL_BASE } from "config";

export const AuthorizeAccount = ({ body, accessToken }) => {
  return fetch(`${BACKEND_URL_BASE}/persons/add_stripe`, {
    method: "POST",
    body: JSON.stringify(body),
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`
    }
  }
  );
};

export const CheckStipeAccount = ({ body, accessToken }) => {
  return fetch(`${BACKEND_URL_BASE}/persons/check_stripe`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`
    }
  }
  );
};
