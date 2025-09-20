// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCbknl4-UoQ_0EXRdh60VSk0NwO35m5amQ",
  authDomain: "aitutor-a87bb.firebaseapp.com",
  projectId: "aitutor-a87bb",
  storageBucket: "aitutor-a87bb.firebasestorage.app",
  messagingSenderId: "135018840336",
  appId: "1:135018840336:web:80bf4dd6d0649bbcd4e595"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
