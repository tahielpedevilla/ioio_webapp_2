import { BACKEND_URL_BASE } from "config";

export const getHomeData = () => {
  return fetch(`${BACKEND_URL_BASE}/home/web`).then((response) =>
    response.json()
  );
};
