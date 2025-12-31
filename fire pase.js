import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase, ref, push, set, onValue } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyA5vhxSWYqJilJbYXsjcySKiLMUq-u2wgw",
  authDomain: "send-b5420.firebaseapp.com",
  databaseURL: "https://send-b5420-default-rtdb.firebaseio.com",
  projectId: "send-b5420",
  storageBucket: "send-b5420.firebasestorage.app",
  messagingSenderId: "8885010874",
  appId: "1:8885010874:web:c989443073ed85dc7b5d83",
  measurementId: "G-WCBFKMSCG3"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export { db, ref, push, set, onValue };