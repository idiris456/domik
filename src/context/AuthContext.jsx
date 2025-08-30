import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { useContext } from "react";
import { createContext } from "react";
import { auth } from "../fireBase";
export const authContext = createContext();
export const useAuth = () => useContext(authContext);
const AuthContext = ({ children }) => {
  const register = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  };
  const signIn = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };
  return (
    <authContext.Provider
      value={{
        register,
        signIn,
      }}
    >
      {children}
    </authContext.Provider>
  );
};

export default AuthContext;
