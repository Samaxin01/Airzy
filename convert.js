import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { 
    getFirestore, doc, onSnapshot, updateDoc, increment 
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// 🔥 YOUR FIREBASE CONFIG
const app = initializeApp({
  apiKey: "AIzaSyDim9k5CHfNythq6ORypN_RfwyLNMuxVLs",
  authDomain: "sign-2fd98.firebaseapp.com",
  projectId: "sign-2fd98",
});

const auth = getAuth(app);
const db = getFirestore(app);

let userRef = null;
let userData = null;

// 🔥 RATE (₦100 = $0.0001)
const RATE = 0.1;

// 🔄 AUTH
onAuthStateChanged(auth, (user) => {

    if (!user) {
        window.location.href = "login.html";
        return;
    }

    document.getElementById("email").innerText = user.email;

    userRef = doc(db, "users", user.uid);

    onSnapshot(userRef, (snap) => {

        if (!snap.exists()) {
            alert("No user data found. Fix signup.");
            return;
        }

        userData = snap.data();

        document.getElementById("naira").innerText = (userData.balance || 0).toLocaleString();
        document.getElementById("usd").innerText = (userData.usdBalance || 0).toFixed(6);

    });

});

// 🔄 CONVERT
window.convert = async function () {

    const btn = document.getElementById("btn");
    const input = document.getElementById("amount");

    if (!userData) {
        alert("Still loading...");
        return;
    }

    const amount = parseFloat(input.value);

    if (!amount || amount <= 0) {
        alert("Enter valid amount");
        return;
    }

    const balance = userData.balance || 0;

    if (amount > balance) {
        alert("Insufficient balance");
        return;
    }

    // 🔥 LOADING
    btn.classList.add("loading");
    btn.innerText = "Converting...";

    try {

        const usd = amount * RATE;

        await updateDoc(userRef, {
            balance: increment(-amount),
            usdBalance: increment(usd)
        });

        input.value = "";

        alert("✅ Converted successfully!");

    } catch (err) {
        console.error(err);
        alert("Error occurred");
    }

    btn.classList.remove("loading");
    btn.innerText = "Convert";
};

