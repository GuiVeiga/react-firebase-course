// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth"
import { getFirestore } from "firebase/firestore"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCgRv9WG1kX_euKSSeI2gsHUb1P-0FaRSA",
  authDomain: "fir-course-79970.firebaseapp.com",
  projectId: "fir-course-79970",
  storageBucket: "fir-course-79970.firebasestorage.app",
  messagingSenderId: "606470247206",
  appId: "1:606470247206:web:90f8487cf3b1d1e443a7e7",
  measurementId: "G-1LC683G63P"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app)
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);