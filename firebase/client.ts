// Import the functions you need from the SDKs you need
import { initializeApp, getApps } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { Auth, getAuth } from "firebase/auth";
import { FirebaseStorage, getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBU3T02iHUB4aojYAb7tb9MUGYS5HHnB-4",
  authDomain: "sheik-5614c.firebaseapp.com",
  projectId: "sheik-5614c",
  storageBucket: "sheik-5614c.firebasestorage.app",
  messagingSenderId: "429656763020",
  appId: "1:429656763020:web:4db9086399e6626d0069a9",
  measurementId: "G-9Z6BYXQVF4"
};

// Initialize Firebase
const currentApps = getApps();

let auth: Auth
let storage: FirebaseStorage

if(!currentApps.length) {
    const app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    storage = getStorage(app);
} else {
    const app = currentApps[0];
    auth = getAuth(app);
    storage = getStorage(app);
}
// const analytics = getAnalytics(app);

export { auth, storage };