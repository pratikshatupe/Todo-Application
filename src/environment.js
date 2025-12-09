// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCaydUNPxp-jIuz6TCphtrFWyAJhewCrkE",
  authDomain: "todo-application-e9e3b.firebaseapp.com",
  databaseURL: "https://todo-application-e9e3b-default-rtdb.firebaseio.com",
  projectId: "todo-application-e9e3b",
  storageBucket: "todo-application-e9e3b.firebasestorage.app",
  messagingSenderId: "728757754800",
  appId: "1:728757754800:web:06cb0d8072df0673925475"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;