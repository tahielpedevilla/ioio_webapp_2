import { createContext, useContext, useEffect, useState } from "react";

export const LocationContext = createContext({
  location: {
    position: {},
    state: ""
  }
});

export const LocationWrapper = ({ children }) => {
  const [location, setLocation] = useState({});
  console.log(location);

  const getLocation = () => {
    navigator.geolocation.getCurrentPosition((position) => {
      setLocation({
        position: {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        },
        state: "accept"
      });
    });
  };

  const requestLocation = () => {
    if (navigator.permissions && navigator.permissions.query) {
      navigator.permissions
        .query({ name: "geolocation" })
        .then(() => { getLocation(); }
        ).catch(({ state }) => {
          setLocation({ state });
        });
    }
  };

  useEffect(() => {
    requestLocation();
  }, []);

  return (
    <LocationContext.Provider value={{ location, requestLocation }}>
      {children}
    </LocationContext.Provider>
  );
};

export function useLocationContext () {
  return useContext(LocationContext);
}
