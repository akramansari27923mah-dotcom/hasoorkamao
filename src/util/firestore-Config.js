
import { initializeApp } from "firebase/app";
const api = import.meta.env.VITE_FIREBASE_API_KEY

const firebaseConfig = {
  apiKey: api,
  authDomain: "hasoorkamao-1f21b.firebaseapp.com",
  projectId: "hasoorkamao-1f21b",
  storageBucket: "hasoorkamao-1f21b.firebasestorage.app",
  messagingSenderId: "596458309848",
  appId: "1:596458309848:web:3091a57723d2b94e8bafad",
  measurementId: "G-6KYPK786RG"
};


const fireStoreConfigApp = initializeApp(firebaseConfig);
export default fireStoreConfigApp
