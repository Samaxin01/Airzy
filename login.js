import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const app = initializeApp({
  apiKey: "AIzaSyDim9k5CHfNythq6ORypN_RfwyLNMuxVLs",
  authDomain: "sign-2fd98.firebaseapp.com",
  projectId: "sign-2fd98",
});

const auth = getAuth(app);
const msg = document.getElementById("msg");

// AUTO REDIRECT IF LOGGED IN
onAuthStateChanged(auth, (user) => {
    if (user && user.emailVerified) {
        window.location.href = "auth-redirect.html";
    }
});

// CUSTOM ERROR MESSAGES
function getError(error) {
    switch (error.code) {
        case "auth/invalid-email":
            return "Invalid email address.";
        case "auth/user-not-found":
            return "No account found.";
        case "auth/wrong-password":
            return "Incorrect password.";
        case "auth/invalid-credential":
            return "Wrong email or password.";
        default:
            return "Login failed. Try again.";
    }
}

// LOGIN FUNCTION
window.login = async function () {

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    msg.innerText = "";

    if (!email || !password) {
        msg.innerText = "Fill all fields ❌";
        return;
    }

    try {
        const userCred = await signInWithEmailAndPassword(auth, email, password);

       // verify
       if (!user.emailVerified) {
    msg.innerText = "Verify your email first 📩";
    return;
}


        // CHECK EMAIL VERIFICATION
        if (!userCred.user.emailVerified) {
            await signOut(auth);
            msg.innerText = "Please verify your email before logging in 📩";
            return;
        }

        msg.innerText = "Login successful ✅";

        setTimeout(() => {
            window.location.href = "auth-redirect.html";
        }, 1000);

    } catch (error) {
        msg.innerText = getError(error);
    }
};