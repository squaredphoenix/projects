import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyDy3BhlAJmNtohWZO25Lwc_qBTubLj3q7E",
    authDomain: "job-tracker-dashboard.firebaseapp.com",
    projectId: "job-tracker-dashboard",
    storageBucket: "job-tracker-dashboard.appspot.com",
    messagingSenderId: "551671873924",
    appId: "1:551671873924:web:600594c5b0a380a4e0ddd1",
    measurementId: "G-GFGJF88PYV",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };
