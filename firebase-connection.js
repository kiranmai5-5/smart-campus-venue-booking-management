import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, signOut } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCfaAU0XKDw3kslA3J8qnt2F4L2S4SslT4",
  authDomain: "smart-campus-venue-27daa.firebaseapp.com",
  projectId: "smart-campus-venue-27daa",
  storageBucket: "smart-campus-venue-27daa.firebasestorage.app",
  messagingSenderId: "36727975648",
  appId: "1:36727975648:web:a53d2683e84bee36bb2a85",
  measurementId: "G-H7ZH1DH0XJ"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

window.campusApi = {
  async signIn(email, password) {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    const docSnap = await getDoc(doc(db, "profiles", user.uid));
    if (!docSnap.exists()) {
      await signOut(auth);
      throw new Error(
        "Your Firebase account has no matching document in the profiles collection. " +
        "Ask the campus administrator to create your profile."
      );
    }

    return { user: { id: user.uid, email: user.email }, profile: docSnap.data() };
  },

  async signOut() {
    await signOut(auth);
  }
};
