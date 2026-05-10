
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { 
    getFirestore, doc, onSnapshot 
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// 🔥 YOUR FIREBASE
const app = initializeApp({
  apiKey: "AIzaSyDim9k5CHfNythq6ORypN_RfwyLNMuxVLs",
  authDomain: "sign-2fd98.firebaseapp.com",
  projectId: "sign-2fd98",
});

const auth = getAuth(app);
const db = getFirestore(app);

let chart;

// NAV
window.go = (page) => window.location.href = page;

// BALANCE ANIMATION
function animateValue(el, start, end, duration) {
    let startTime = null;

    function step(timestamp) {
        if (!startTime) startTime = timestamp;
        let progress = Math.min((timestamp - startTime) / duration, 1);

        el.innerText = Math.floor(progress * (end - start) + start).toLocaleString();

        if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
}

// AUTH + REALTIME
onAuthStateChanged(auth, (user) => {

    if (!user) {
        window.location.href = "login.html";
        return;
    }

    document.getElementById("email").innerText = user.email;

    const ref = doc(db, "users", user.uid);

    onSnapshot(ref, (snap) => {

        if (!snap.exists()) return;

        const data = snap.data();

        const balance = data.balance || 0;

        // 💰 Animate balance
        animateValue(document.getElementById("balance"), 0, balance, 1000);

        // 📊 Stats
        document.getElementById("earnings").innerText = "UTG" + balance.toLocaleString();
        document.getElementById("referrals").innerText = data.referrals || 0;
        document.getElementById("tasks").innerText = (data.completedTasks || []).length;
        document.getElementById("withdrawn").innerText = "UTG" + (data.withdrawn || 0);

        // 📈 Graph
        const history = data.earningsHistory || [0, 200, 400, 800];

        const ctx = document.getElementById("earnChart");

        if (chart) chart.destroy();

        chart = new Chart(ctx, {
            type: "line",
            data: {
                labels: ["1","2","3","4","5","6","7"],
                datasets: [{
                    data: history,
                    borderColor: "#f7d37a",
                    backgroundColor: "rgba(247,211,122,0.1)",
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                plugins: { legend: { display: false } },
                scales: {
                    x: { ticks: { color: "#888" }, grid: { color: "#222" }},
                    y: { ticks: { color: "#888" }, grid: { color: "#222" }}
                }
            }
        });

    });

});