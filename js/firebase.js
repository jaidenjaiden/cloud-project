
<script type="module">
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyCXOs5lCfDDqldYv0uG5mQqt-3mu0U_vhg",
    authDomain: "cloud-project-f5565.firebaseapp.com",
    projectId: "cloud-project-f5565",
    storageBucket: "cloud-project-f5565.firebasestorage.app",
    messagingSenderId: "597846202000",
    appId: "1:597846202000:web:bd03b71bb85fc4f430aa15",
    measurementId: "G-LNT2HP7D5L"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
</script>