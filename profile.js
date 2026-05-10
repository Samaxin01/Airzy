import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const app = initializeApp({
  apiKey: "AIzaSyDim9k5CHfNythq6ORypN_RfwyLNMuxVLs",
  authDomain: "sign-2fd98.firebaseapp.com",
  projectId: "sign-2fd98",
});

const auth = getAuth(app);
const db = getFirestore(app);

// PROTECT PAGE
onAuthStateChanged(auth, async (user) => {

    if (!user) {
        window.location.href = "login.html";
        return;
    }

    // SHOW EMAIL
    document.getElementById("email").innerText = user.email;
    document.getElementById("email2").innerText = user.email;

    // GET FIRESTORE DATA
    const docRef = doc(db, "users", user.uid);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
        const data = docSnap.data();

        document.getElementById("balance").innerText = "UTG" + data.balance;
        document.getElementById("date").innerText = data.joinDate;
        document.getElementById("refs").innerText = data.referrals;
    }
});

// LOGOUT
window.logout = function () {
    signOut(auth);
    window.location.href = "login.html";
};