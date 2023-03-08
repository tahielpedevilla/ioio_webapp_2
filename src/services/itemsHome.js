import { apiItemsHomePaths, BACKEND_URL_BASE } from "config";

export const getItemsHome = ({ action, location }) => {
  const path = action === "nearby" && location
    ? `${apiItemsHomePaths.nearby}?lat=${location.position.latitude}&long=${location.position.longitude}&max=10000`
    : `${apiItemsHomePaths[action]}`;

  return fetch(`${BACKEND_URL_BASE}${path}`).then((response) =>
    response.json()
  );
};
