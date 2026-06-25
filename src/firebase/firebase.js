import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDFi5YJ-EfPqt_8L6bpbxFrNtnub7b8QF0",
  authDomain: "halalku-by-zzonix-cipta-solusi.firebaseapp.com",
  projectId: "halalku-by-zzonix-cipta-solusi",
  storageBucket: "halalku-by-zzonix-cipta-solusi.firebasestorage.app",
  messagingSenderId: "1084423097567",
  appId: "1:1084423097567:web:94d5823e60df633911ed6a"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);