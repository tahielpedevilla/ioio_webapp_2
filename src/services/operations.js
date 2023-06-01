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

export const getOperationDetail = (operationUuid, accessToken) => {
  return fetch(`${BACKEND_URL_BASE}/operations2/${operationUuid}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  }
  );
};

export const signOperation = (operationUuid, accessToken) => {
  return fetch(`${BACKEND_URL_BASE}/operations2/${operationUuid}/sign`, {
    method: "POST",
    body: JSON.stringify({ method: "PASSWORD", secret: "IOIO" }),
    headers: {
      "content-type": "application/json",
      Authorization: `Bearer ${accessToken}`
    }
  }
  );
};

export const notifyPayment = (operationUuid, accessToken, number) => {
  return fetch(`${BACKEND_URL_BASE}/operations2/${operationUuid}/notify_payment`, {
    method: "POST",
    body: JSON.stringify({ payment_claim: `TRANSFER:${number}` }),
    headers: {
      "content-type": "application/json",
      Authorization: `Bearer ${accessToken}`
    }
  }
  );
};

export const confirmPayment = (operationUuid, accessToken) => {
  return fetch(`${BACKEND_URL_BASE}/operations2/${operationUuid}/confirm_payment`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  }
  );
};

export const checkStatusOperation = (operationUuid, accessToken) => {
  return fetch(`${BACKEND_URL_BASE}/operations2/${operationUuid}/check_update`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  }
  );
};

export const getEphemeralKeys = (account, accessToken) => {
  return fetch(`${BACKEND_URL_BASE}/persons/payment_keys`, {
    body: JSON.stringify({
      test: true,
      account
    }),
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`
    }
  }
  );
};

export const getPaymentIntent = (operationUuid, account, accessToken) => {
  return fetch(`${BACKEND_URL_BASE}/operations2/${operationUuid}/get_payment`, {
    body: JSON.stringify({
      test: true,
      account
    }),
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`
    }
  }
  );
};

export const getPricesDetail = (itemUuid, options) => {
  return fetch(`${BACKEND_URL_BASE}/items2/${itemUuid}/quote`, {
    method: "POST",
    body: JSON.stringify(options),
    headers: {
      "Content-Type": "application/json"
    }
  }
  );
};

export const updateOperation = () => {};
