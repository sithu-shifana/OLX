import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import "./login.css";

function EmailLogin() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleNext = async () => {
    try {
      if (!email) {
        setError("Enter email");
        return;
      }

      await api.post("/auth/send-email-otp", { email });

      localStorage.setItem("loginEmail", email);

      navigate("/email-otp");

    } catch (err) {
      setError("Error sending OTP");
    }
  };

  return (
    <div className="login-container">
      <h2>Enter Email</h2>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      {error && <p className="error">{error}</p>}

      <button onClick={handleNext}>Next</button>
    </div>
  );
}

export default EmailLogin;
