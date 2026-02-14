import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import { AuthContext } from "../../context/AuthContext";
import "./login.css";

function PhoneOtp() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const phone = localStorage.getItem("loginPhone");

  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");

  const handleVerify = async () => {
    try {
      const res = await api.post("/auth/verify-phone-otp", {
        phone,
        otp,
      });

      // If new user → go to name page
      if (res.data.needName) {
        navigate("/enter-name");
        return;
      }

      // If existing user → login
      login(res.data);
      localStorage.removeItem("loginPhone");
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

export default PhoneOtp;
