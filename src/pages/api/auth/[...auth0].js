/* eslint-disable camelcase */
import { handleAuth, handleLogin } from "@auth0/nextjs-auth0";

export default handleAuth({
  signup: handleLogin({
    authorizationParams: { screen_hint: "signup", allowedConnections: ["google", "facebook"] },
    redirectUrl: "http://localhost:3000/",
    language: "es",
    auth: {
      redirect: false
    },
    popupOptions: { width: 300, height: 400, left: 0, top: 0 }
  })
});
