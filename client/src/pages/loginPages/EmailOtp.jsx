import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import { AuthContext } from "../../context/AuthContext";
import "./login.css";

function EmailOtp() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const email = localStorage.getItem("loginEmail");

  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");

  const handleVerify = async () => {
    try {
      const res = await api.post("/auth/verify-email-otp", {
        email,
        otp,
      });

      if (res.data.setPassword) {
        navigate("/set-password");
        return;
      }

      login(res.data);
      localStorage.removeItem("loginEmail");
      navigate("/");

    } catch (err) {
      setError("Invalid OTP");
    }
  };

  return (
    <div className="login-container">
      <h2>Enter OTP</h2>

      <input
        placeholder="4-digit OTP"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
      />

      {error && <p className="error">{error}</p>}

      <button onClick={handleVerify}>Verify</button>
    </div>
  );
}

export default EmailOtp;
