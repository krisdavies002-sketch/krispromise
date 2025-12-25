// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth,createUserWithEmailAndPassword,signInWithEmailAndPassword }
 from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDrYslTcJJaYRUDr9Nq9jTC1zhAfXk81kI",
  authDomain: "krisdavies-40a54.firebaseapp.com",
  projectId: "krisdavies-40a54",
  storageBucket: "krisdavies-40a54.firebasestorage.app",
  messagingSenderId: "451451714342",
  appId: "1:451451714342:web:0b0e26e3dcb19a85d81fe7",
  measurementId: "G-2W24FSXDJY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
window.signup= async function() {
    const username=
    document.getElementById("username").Value;
    const password=
    document.getElementById("password").Value;
    const message =
    document.getElementById("message");

    if(username===""|| password===""){
        message.textContent="Fill all fields!";
        message.style.color="red";
        return
    }
    try{
        await
    createUserWithEmailAndPassword(auth,username,password);
     
        message.textContent= "signup successful!";
        message.style.color="lightgreen";
    } 
     
      catch(error) {message.textContent=error.message;message.style.color="red";};

    }

window.login= async function() 
    
 {
    const username=
    document.getElementById("username").Value
    const password=
    document.getElementById("password").Value
    const message=
    document.getElementById("message");
    if(!username||!password) {
        message.textContent="Fill all fields!";
        message.style.color="red";
        return;
    }

   try{
    await
 signInWithEmailAndPassword(auth,username,password);
     
        message.textContent= "Login successful!";
        message.style.color="lightgreen";
           window.location.href = "home.html"; //redirect after login
     }
      catch(error){message.textContent=error.message;message.style.color="red";}



};

