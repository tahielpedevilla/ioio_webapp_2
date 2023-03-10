import { apiItemsHomePaths, BACKEND_URL_BASE } from "config";

export const getItemsHome = ({ action, location }) => {
  const path = action === "nearby" && location.position
    ? `${apiItemsHomePaths.nearby}?lat=${location.position.latitude}&lng=${location.position.longitude}&max=5000&page=1`
    : `${apiItemsHomePaths[action]}?page=1`;
  return fetch(`${BACKEND_URL_BASE}${path}`).then((response) =>
    response.json()
  );
};
