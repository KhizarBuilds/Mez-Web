import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

export const firebaseConfig = {
  apiKey: "AIzaSyBt6I5DA8pV2l_Hh9pccX5tfjwTvNOjqgg",
  authDomain: "mezz-46e54.firebaseapp.com",
  databaseURL: "https://mezz-46e54-default-rtdb.firebaseio.com",
  projectId: "mezz-46e54",
  storageBucket: "mezz-46e54.firebasestorage.app",
  messagingSenderId: "634165947874",
  appId: "1:634165947874:web:accfba238684a418e95dbb",
  measurementId: "G-RQFHBCEEMB",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export default app;
