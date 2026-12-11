import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBqClz7Yk0968EXhc70YBhg7E4Pudlfh_M",
  authDomain: "couplearena-eeede.firebaseapp.com",
  databaseURL: "https://couplearena-eeede-default-rtdb.firebaseio.com",
  projectId: "couplearena-eeede",
  storageBucket: "couplearena-eeede.firebasestorage.app",
  messagingSenderId: "322721208913",
  appId: "1:322721208913:web:dacfa71aacbe16a81b3670",
  measurementId: "G-QNQCMYTC8J"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
console.log("Firebase Connected");