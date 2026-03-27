// Import the functions you need from the SDKs you need
import { getAnalytics } from "firebase/analytics";
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDdL-nlQoIio5OnLzVo_fOZHU88H3wov-w",
  authDomain: "fika-fiti-taxi-services.firebaseapp.com",
  projectId: "fika-fiti-taxi-services",
  storageBucket: "fika-fiti-taxi-services.firebasestorage.app",
  messagingSenderId: "785854020943",
  appId: "1:785854020943:web:0f8ed799414c1f4cddd93a",
  measurementId: "G-1X2GHSNG8V",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
