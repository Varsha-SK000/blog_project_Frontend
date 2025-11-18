import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCJ8tVl5iWo-k0hMHlYvl8oFDnNmPQr-lM",
  authDomain: "blog-app-emc-c0616.firebaseapp.com",
  projectId: "blog-app-emc-c0616",
  storageBucket: "blog-app-emc-c0616.firebasestorage.app",
  messagingSenderId: "224593759576",
  appId: "1:224593759576:web:81027ee44ad4581c29692d",
  measurementId: "G-WFEKMDMBY5"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);