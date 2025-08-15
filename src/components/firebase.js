// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCtqWAgHLAQp5fTA1UMKcx1hjWhwyzqlIs",
  authDomain: "ilakkanam-19d17.firebaseapp.com",
  projectId: "ilakkanam-19d17",
  storageBucket: "ilakkanam-19d17.firebasestorage.app",
  messagingSenderId: "847998085877",
  appId: "1:847998085877:web:68456a91eab5df1f52f3bc",
  measurementId: "G-2FHX6EFRE3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Firestore
const db = getFirestore(app);

// Export db so other files can import it
export { db };
