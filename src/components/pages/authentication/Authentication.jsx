import { useState } from "react";
import { authContext, useAuth } from "../../../context/AuthContext";
import "./Authentication.scss";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router-dom";

const Authentication = () => {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { register, signIn } = useAuth(authContext);
  const resetState = () => {
    setEmail("");
    setPassword("");
    nav("/");
  };
  const handleRegister = async () => {
    await register(email, password);
    resetState();
  };
  const handleSignIn = async () => {
    await signIn(email, password);
    resetState();
  };
  return (
    <div className="auth">
      <div className="auth__container">
        <h2 className="auth__title">Добро пожаловать</h2>
        <div className="auth__form">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Email"
            className="auth__input"
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Password"
            className="auth__input"
          />
          <button
            onClick={() => handleSignIn()}
            className="auth__btn auth__btn--login"
          >
            Войти
          </button>
          <button
            onClick={() => handleRegister()}
            className="auth__btn auth__btn--register"
          >
            Регистрация
          </button>
          <button className="auth__btn auth__btn--google">
            <FcGoogle size={20} />
            <span>Войти через Google</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Authentication;
