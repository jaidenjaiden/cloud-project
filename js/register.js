
import app from "./firebase.js";

import {
 getAuth,
 createUserWithEmailAndPassword
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const auth = getAuth(app);

window.register = function(){

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    createUserWithEmailAndPassword(auth, email, password)
    .then(() => {

        alert("Registration Successful");

        window.location.href = "login.html";

    })
    .catch((error) => {
        alert(error.message);
    });
}