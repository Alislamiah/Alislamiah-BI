import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, setPersistence, browserLocalPersistence } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

export const firebaseConfig = {
  apiKey: "AIzaSyBrv1ky0Br5nLb68uvdXE3o6QdzTKpIU4g",
  authDomain: "alislamiah-ai-34202.firebaseapp.com",
  projectId: "alislamiah-ai-34202",
  storageBucket: "alislamiah-ai-34202.firebasestorage.app",
  messagingSenderId: "683051452829",
  appId: "1:683051452829:web:e96e40422c7f31e563c774",
  measurementId: "G-LFQLND010S"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
await setPersistence(auth, browserLocalPersistence);
