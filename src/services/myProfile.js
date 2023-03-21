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

export const getUserData = () => fetch(`${APP_URL_BASE}/api/me`).then((result) => result.json());
