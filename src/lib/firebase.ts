import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// These values are public by design: every visitor's browser receives them.
// Kept in the code so that a build can never go out without them.
const app = initializeApp({
  apiKey: "AIzaSyCBJejNBVlVEDG6capEvGl63gsZBEe_Xs4",
  authDomain: "brand-shop-10-b5fbc.firebaseapp.com",
  projectId: "brand-shop-10-b5fbc",
  storageBucket: "brand-shop-10-b5fbc.appspot.com",
  messagingSenderId: "988141983802",
  appId: "1:988141983802:web:8e797ef48872d7c5c9bd03",
});

export const auth = getAuth(app);
