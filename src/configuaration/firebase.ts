import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyALzHeV4r6n9gdg3o06Re55zGrbQsfb9go",
  authDomain: "polling-app-8b3fe.firebaseapp.com",
  projectId: "polling-app-8b3fe",
  storageBucket: "polling-app-8b3fe.firebasestorage.app",
  messagingSenderId: "400477757533",
  appId: "1:400477757533:web:076955956873c3f1b3edb4",
  measurementId: "G-W8BKGBXXWB"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
