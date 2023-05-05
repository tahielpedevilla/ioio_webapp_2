import { getUserData } from "@/services/myProfile";
import { useUser } from "@auth0/nextjs-auth0/client";
import React, { useEffect, useState } from "react";

export const UserDataContext = React.createContext({
  userData: {},
  accessToken: undefined
});

export const UserDataWrapper = ({ children }) => {
  const [userData, setUserData] = useState(undefined);
  const [accessToken, setAccessToken] = useState(undefined);

  const { user } = useUser();

  useEffect(() => {
    if (user) {
      getUserData().then((result) => {
        setAccessToken(result.accessToken);
        setUserData(result.userData);
      });
    }
  }, [user]);

  return (
    <UserDataContext.Provider value={{ userData, accessToken }}>
      {children}
    </UserDataContext.Provider>
  );
};

export function useUserDataContext () {
  return React.useContext(UserDataContext);
}
