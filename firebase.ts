import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA7GNy4HtJs1U7nCU26mcyPoJ_diN6guDo",
  authDomain: "wedding-art-portfolio.firebaseapp.com",
  projectId: "wedding-art-portfolio",
  storageBucket: "wedding-art-portfolio.firebasestorage.app",
  messagingSenderId: "326608209767",
  appId: "1:326608209767:web:54459cd8fea288329f91c2",
  measurementId: "G-TQ4Z85321R"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication and export the tools we need
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();