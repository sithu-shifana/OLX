import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import "./login.css";

function PhoneLogin() {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleNext = async () => {
    try {
      if (!phone) {
        setError("Enter phone number");
        return;
      }

      await api.post("/auth/send-phone-otp", { phone });

      // Save phone in localStorage
      localStorage.setItem("loginPhone", phone);

      navigate("/phone-otp");

    } catch (err) {
      setError("Error sending OTP",err);
    }
  };

  return (
    <div className="login-container">
      <h2>Enter Phone Number</h2>

      <input
        placeholder="Phone Number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      {error && <p className="error">{error}</p>}

      <button onClick={handleNext}>Next</button>
    </div>
  );
}

export default PhoneLogin;
