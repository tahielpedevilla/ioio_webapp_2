import React, { useEffect, useState } from "react";

export const LocationContext = React.createContext({
  location: {},
});

export const LocationWrapper = ({ children }) => {
  const [location, setLocation] = useState({});

  const getLocation = () => {
    navigator.geolocation.getCurrentPosition((position) => {
      setLocation({
        position: {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        },
      });
    });
  };

  useEffect(() => {
    const requestChromeLocation = () => {
      if (navigator.permissions && navigator.permissions.query) {
        navigator.permissions
          .query({ name: "geolocation" })
          .then(({ state }) => {
            setLocation({ state });
            if (state !== "denied") getLocation();
          });
      }
    };

    const requestSafariLocation = () => {
      try {
        getLocation();
        setLocation({ state: "granted" });
      } catch (e) {
        setLocation({ state: "denied" });
      }
    };

    const ua = navigator.userAgent.toLowerCase();
    if (ua.indexOf("safari") != -1) {
      if (ua.indexOf("chrome") > -1) {
        requestChromeLocation();
      } else {
        requestSafariLocation();
      }
    }
  }, []);

  return (
    <LocationContext.Provider value={{ location }}>
      {children}
    </LocationContext.Provider>
  );
};

export function useLocationContext() {
  return React.useContext(LocationContext);
}
