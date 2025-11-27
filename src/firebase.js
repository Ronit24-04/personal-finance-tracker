// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore, doc, setDoc } from "firebase/firestore";
// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAyZOdxxSEuwcfE3Tagit7cghF8IMfDRYo",
  authDomain: "finance-tracker-6b34d.firebaseapp.com",
  projectId: "finance-tracker-6b34d",
  storageBucket: "finance-tracker-6b34d.firebasestorage.app",
  messagingSenderId: "308343222818",
  appId: "1:308343222818:web:be1ddf367efae450a4d07b",
  measurementId: "G-PZPVKV44ZY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { db, auth, provider, doc, setDoc };