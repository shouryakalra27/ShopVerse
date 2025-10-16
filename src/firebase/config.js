import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDZ9448yxIjv3Goz1c_7j_TXNN_QSb-Im8",
  authDomain: "shopverse-fb875.firebaseapp.com",
  projectId: "shopverse-fb875",
  storageBucket: "shopverse-fb875.firebasestorage.app",
  messagingSenderId: "469184272985",
  appId: "1:469184272985:web:2075d8b74394a7c6bb6f48",
  measurementId: "G-970DNX90CK"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();