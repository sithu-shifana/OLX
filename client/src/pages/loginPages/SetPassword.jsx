import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import { AuthContext } from "../../context/AuthContext";
import "./login.css";

function SetPassword() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const email = localStorage.getItem("loginEmail");

  const [password, setPassword] = useState("");

  const handleSetPassword = async () => {
    const res = await api.post("/auth/set-password", {
      email,
      password,
    });

    login(res.data);

    localStorage.removeItem("loginEmail");

    navigate("/");
  };

  return (
    <div className="login-container">
      <h2>Create Password</h2>

      <input
        type="password"
        placeholder="Minimum 10 characters"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleSetPassword}>Continue</button>
    </div>
  );
}

export default SetPassword;
