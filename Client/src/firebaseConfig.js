import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCfIFK3Q5hPDLF0lfZkK95eT8XYOTUWlGQ",
  authDomain: "thinkloop-7a7fc.firebaseapp.com",
  projectId: "thinkloop-7a7fc",
  storageBucket: "thinkloop-7a7fc.firebasestorage.app",
  messagingSenderId: "360851676576",
  appId: "1:360851676576:web:2392e12e643c4142bc58c5"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

provider.setCustomParameters({
  prompt: 'select_account'
});

export { auth, provider };
