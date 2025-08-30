import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyAb6i6tcoEypch2FmSYkewCqkQZI3dscwk",
  authDomain: "domik-e89fe.firebaseapp.com",
  projectId: "domik-e89fe",
  storageBucket: "domik-e89fe.firebasestorage.app",
  messagingSenderId: "837930375490",
  appId: "1:837930375490:web:763a25fc7eff84873a50db",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;
