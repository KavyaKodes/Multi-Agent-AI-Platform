// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider} from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "cortexai-3c9b3.firebaseapp.com",
  projectId: "cortexai-3c9b3",
  storageBucket: "cortexai-3c9b3.firebasestorage.app",
  messagingSenderId: "275157429946",
  appId: "1:275157429946:web:07570084e7b98e604e9c83"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig)
export const auth=getAuth(app)
export const googleProvider=new GoogleAuthProvider()