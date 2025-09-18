// Import Firebase SDKs
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import { getAuth, sendPasswordResetEmail } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyAmhMYeEboUTY3_bK7BuOTzoxuDdptsoGw",
  authDomain: "portfolio-auth-6074a.firebaseapp.com",
  projectId: "portfolio-auth-6074a",
  storageBucket: "portfolio-auth-6074a.firebasestorage.app",
  messagingSenderId: "262394985302",
  appId: "1:262394985302:web:8b57adbf20688fb82b34f7",
  measurementId: "G-E2P3JBGFZG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Fade-in when page loads
window.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("fade-in");
});

// Handle Reset Password
const form = document.querySelector(".form-box");
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.querySelector('input[type="email"]').value;

  if (!email) {
    alert("⚠️ Please enter your email address.");
    return;
  }

  sendPasswordResetEmail(auth, email)
    .then(() => {
      alert("📩 Password reset email sent! Check your inbox (or Spam).");
      document.body.classList.remove("fade-in");
      setTimeout(() => {
        window.location.href = "login.html"; // back to login after sending
      }, 500);
    })
    .catch((error) => {
      console.error("Reset error:", error.code, error.message);
      alert(`❌ Error: ${error.code}\n${error.message}`);
    });
});
