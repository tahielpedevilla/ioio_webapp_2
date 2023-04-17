import { BACKEND_URL_BASE, APP_URL_BASE } from "config";

export const getUserReviews = (id) => {
  return fetch(`${BACKEND_URL_BASE}/reviews?target=person_${id}&page=1`).then((response) =>
    response.json()
  );
};

export const getUserItems = (id) => {
  return fetch(`${BACKEND_URL_BASE}/public_items?owner__uuid=${id}&page=1`).then((response) =>
    response.json()
  );
};

export const getUserBaskets = (id, accessToken) => {
  return fetch(`${BACKEND_URL_BASE}/baskets?owner__uuid=${id}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  }).then((response) =>
    response.json()
  );
};

export const createBasket = ({ body, accessToken }) => {
  return fetch(`${BACKEND_URL_BASE}/baskets`, {
    method: "POST",
    body: JSON.stringify(body),
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`
    }
  }
  );
};

export const getBasket = ({ id, userUuid, accessToken }) => {
  return fetch(`${BACKEND_URL_BASE}/baskets/${id}?owner__uuid=${userUuid}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  }
  ).then((response) =>
    response.json()
  );
};

export const deleteBasket = ({ id, accessToken }) => {
  return fetch(`${BACKEND_URL_BASE}/baskets/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  }
  );
};

export const deleteBasketItem = ({ id, body, accessToken }) => {
  return fetch(`${BACKEND_URL_BASE}/baskets/${id}`, {
    method: "PATCH",
    body: JSON.stringify(body),
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`
    }
  }
  ).then((response) => {
    console.log(response);
    response.json();
  }
  );
};

export const getUserData = () => fetch(`${APP_URL_BASE}/api/me`).then((result) => result.json());

export const updateProfileData = ({ body, accessToken }) => {
  return fetch(`${BACKEND_URL_BASE}/users/me`, {
    method: "PUT",
    body: JSON.stringify(body),
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`
    }
  }
  );
};

export const updatePersonsData = ({ body, accessToken, userId }) => {
  try {
    return fetch(`${BACKEND_URL_BASE}/persons/${userId}`, {
      method: "PUT",
      body,
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${accessToken}`
      }
    }
    );
  } catch (err) { console.log(err); }
};

export const updateUserPhone = ({ body, accessToken, userId }) => {
  try {
    return fetch(`${BACKEND_URL_BASE}/persons/${userId}`, {
      method: "PATCH",
      body: JSON.stringify(body),
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`
      }
    }
    );
  } catch (err) { console.log(err); }
};

export const getFilteredRentals = ({ step, direction, page = "1", accessToken }) => {
  return fetch(`${BACKEND_URL_BASE}/public_operations/filtered?${step ? `step=${step}&` : ""}${direction ? `direction=${direction}&` : ""}page=${page}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  }
  ).then((response) =>
    response.json()
  );
};
