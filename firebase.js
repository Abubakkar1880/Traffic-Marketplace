import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "আপনার Firebase API KEY",
  authDomain: "trafiqo-project.firebaseapp.com",
  projectId: "trafiqo-project",
  storageBucket: "trafiqo-project.firebasestorage.app",
  messagingSenderId: "434860629866",
  appId: "1:434860629866:web:55fa9ce8e297757f7c4f13",
  measurementId: "G-XH08GNC4HV"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
