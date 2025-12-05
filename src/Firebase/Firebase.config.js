// Import the functions you need from the SDKs you need
import { initializeApp, } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD0Q185GXkJqNc263bJAUSb_Ki8ff26Otk",
  authDomain: "assignment-09-2a97a.firebaseapp.com",
  projectId: "assignment-09-2a97a",
  storageBucket: "assignment-09-2a97a.firebasestorage.app",
  messagingSenderId: "1023421378607",
  appId: "1:1023421378607:web:13713d2661814648bd56da"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app)
