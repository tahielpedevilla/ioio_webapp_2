/* eslint-disable camelcase */
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCfRYJyf1s-J_HTsjhiyT5I63KLlj5KbVg",
  authDomain: "ioio-app.firebaseapp.com",
  projectId: "ioio-app",
  storageBucket: "ioio-app.appspot.com",
  messagingSenderId: "661891254216",
  appId: "1:661891254216:web:35e1cf62552533d680a2fd"
};

const app = initializeApp(firebaseConfig, "verify-phone");

export const auth = getAuth(app);
