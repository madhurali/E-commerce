registrationForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const firstName = registrationForm.querySelectorAll("input")[0].value;
    const lastName = registrationForm.querySelectorAll("input")[1].value;
    const email = registrationForm.querySelectorAll("input")[2].value;
    const phone = registrationForm.querySelectorAll("input")[3].value;
    const password = registrationForm.querySelectorAll("input")[4].value;
    const confirmPassword = registrationForm.querySelectorAll("input")[5].value;

    if (password !== confirmPassword) {
        alert("Password जुळत नाही!");
        return;
    }

    try {
        // 1. Firebase Authentication मध्ये user create करा
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // 2. Firestore मध्ये अतिरिक्त डेटा सेव करा
        await setDoc(doc(db, "users", user.uid), {
            uid: user.uid,
            firstName: firstName,
            lastName: lastName,
            email: email,
            phone: phone,
            createdAt: new Date()
        });

        alert("Registration Successful! 👍");
    } 
    catch (error) {
        alert(error.message);
    }
});

const userLoginForm = document.getElementById("user-login-form");

userLoginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = userLoginForm.querySelector('input[type="email"]').value;
    const password = userLoginForm.querySelector('input[type="password"]').value;

    try {
        await signInWithEmailAndPassword(auth, email, password);
        alert("Login Successful!");
        window.location.href = "AgriShop-main.html"; 
    } catch (error) {
        alert(error.message);
    }
});
 // Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyAq5Ee739s0FFZ1wYmgGRSrn5Ht8YFdArU",
    authDomain: "temp-8fdf1.firebaseapp.com",
    projectId: "temp-8fdf1",
    storageBucket: "temp-8fdf1.firebasestorage.app",
    messagingSenderId: "937417631112",
    appId: "1:937417631112:web:0840568644c3f63e42463d",
    measurementId: "G-7VRC5T7X0F"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);


import { getFirestore, doc, setDoc } from "firebase/firestore";

const db = getFirestore();

await setDoc(doc(db, "users", user.uid), {
  name: user.displayName,
  email: user.email
});