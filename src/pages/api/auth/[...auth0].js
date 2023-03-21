/* eslint-disable camelcase */
import { getAccessToken, handleAuth, handleLogin } from "@auth0/nextjs-auth0";

export default handleAuth({
  signup: handleLogin({
    authorizationParams: {
      screen_hint: "signup",
      audience: "https://ioio.auth0.com/api/v2/",
      scope: "openid profile email",
      ui_locales: "es"
    }
  }),
  login: handleLogin({
    authorizationParams: {
      audience: "https://ioio.auth0.com/api/v2/",
      scope: "openid profile email",
      ui_locales: "es"
    }
  }),
  token: getAccessToken()
});
