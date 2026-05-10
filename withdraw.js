import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { 
    getFirestore, doc, onSnapshot, updateDoc, arrayUnion, increment 
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// 🔥 FIREBASE CONFIG
const app = initializeApp({
  apiKey: "AIzaSyDim9k5CHfNythq6ORypN_RfwyLNMuxVLs",
  authDomain: "sign-2fd98.firebaseapp.com",
  projectId: "sign-2fd98",
});

const auth = getAuth(app);
const db = getFirestore(app);

let userRef, userData;

// 🔄 AUTH
onAuthStateChanged(auth, (user) => {

    if (!user) {
        window.location.href = "login.html";
        return;
    }

    userRef = doc(db, "users", user.uid);

    onSnapshot(userRef, (snap) => {

        if (!snap.exists()) {
            alert("User data not found");
            return;
        }

        userData = snap.data();

        document.getElementById("usd").innerText = (userData.usdBalance || 0).toFixed(6);

        renderHistory();

    });

});

// 💸 WITHDRAW FUNCTION
window.withdraw = async function () {

    const btn = document.getElementById("btn");

    const amount = parseFloat(document.getElementById("amount").value);
    const network = document.getElementById("network").value;
    const number = document.getElementById("number").value;
    const name = document.getElementById("name").value;

    if (!amount || amount <= 0) return alert("Enter valid amount");
    if (!network) return alert("Select network");
    if (!number || !name) return alert("Fill all fields");

    if (amount > (userData.usdBalance || 0)) {
        return alert("Insufficient balance");
    }

    // 🔥 LOADING
    btn.classList.add("loading");
    btn.innerText = "Processing...";

    const request = {
        id: Date.now().toString(),
        amount: amount,
        network: network,
        number: number,
        name: name,
        status: "Pending",
        date: Date.now(),
        processedDate: null
    };

    try {

        await updateDoc(userRef, {
            usdBalance: increment(-amount),
            withdrawHistory: arrayUnion(request)
        });

        document.getElementById("amount").value = "";
        document.getElementById("number").value = "";
        document.getElementById("name").value = "";

        alert("✅ Withdrawal submitted!");

    } catch (err) {
        console.error(err);
        alert("Error occurred");
    }

    btn.classList.remove("loading");
    btn.innerText = "Withdraw";
};

// 📊 HISTORY DISPLAY
function renderHistory() {

    let html = "";

    (userData.withdrawHistory || []).slice().reverse().forEach(w => {

        html += `
        <div class="history">
            <strong>$${w.amount}</strong> - ${w.status} <br>
            ${w.network} | ${w.number}<br>

            <small>
            Requested: ${new Date(w.date).toLocaleString()}<br>
            ${w.processedDate 
                ? "Processed: " + new Date(w.processedDate).toLocaleString() 
                : "Processing..."}
            </small>
        </div>
        <hr>
        `;
    });

    document.getElementById("history").innerHTML = html;
}