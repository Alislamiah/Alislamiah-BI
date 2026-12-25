import { auth, db } from "./firebase.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { doc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

export function requireUser(callback) {
  return onAuthStateChanged(auth, async user => {
    if (!user) {
      location.replace("signin.html");
      return;
    }
    try {
      await setDoc(doc(db, "users", user.uid), {
        name: user.displayName || (user.email ? user.email.split("@")[0] : "User"),
        email: user.email || "",
        biLastSeen: serverTimestamp()
      }, { merge: true });
    } catch (e) {
      console.warn("Profile update:", e);
    }
    callback(user);
  });
}

export async function logout() {
  try {
    await signOut(auth);
  } catch (e) {
    console.warn(e);
  }
  location.replace("signin.html");
}

export function esc(v) {
  return String(v ?? "").replace(/[&<>"']/g, c => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));
}

export function money(v) {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(Number(v) || 0);
}
