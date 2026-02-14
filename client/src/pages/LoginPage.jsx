import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function LoginPage() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [mode, setMode] = useState("choose"); 
  const [step, setStep] = useState(1);

  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");

  /* ================= PHONE FLOW ================= */

  const sendPhoneOtp = async () => {
    try {
      await api.post("/auth/send-phone-otp", { phone });
      setStep(2);
    } catch (err) {
      setMessage("Error sending OTP");
    }
  };

  const verifyPhoneOtp = async () => {
    try {
      const res = await api.post("/auth/verify-phone-otp", {
        phone,
        otp,
      });

      if (res.data.newUser) {
        setMessage("New user created. Please login again.");
        setStep(1);
        return;
      }

      login(res.data);
      navigate("/");
    } catch (err) {
      setMessage("Invalid OTP");
    }
  };

  /* ================= EMAIL FLOW ================= */

  const sendEmailOtp = async () => {
    try {
      await api.post("/auth/send-email-otp", { email });
      setStep(2);
    } catch (err) {
      setMessage("Error sending OTP");
    }
  };

  const verifyEmailOtp = async () => {
    try {
      const res = await api.post("/auth/verify-email-otp", {
        email,
        otp,
      });

      if (res.data.setPassword) {
        setStep(3);
        return;
      }

      login(res.data);
      navigate("/");
    } catch (err) {
      setMessage("Invalid OTP");
    }
  };

  const setUserPassword = async () => {
    try {
      const res = await api.post("/auth/set-password", {
        email,
        password,
      });

      login(res.data);
      navigate("/");
    } catch (err) {
      setMessage("Error setting password");
    }
  };

  const loginWithPassword = async () => {
    try {
      const res = await api.post("/auth/login-password", {
        email,
        password,
      });

      login(res.data);
      navigate("/");
    } catch (err) {
      setMessage("Invalid credentials");
    }
  };

  /* ================= UI ================= */

  return (
    <div style={{ width: "300px", margin: "50px auto" }}>
      <h2>Login</h2>

      {message && <p style={{ color: "red" }}>{message}</p>}

      {mode === "choose" && (
        <>
          <button onClick={() => { setMode("phone"); setStep(1); }}>
            Continue with Phone
          </button>
          <br /><br />
          <button onClick={() => { setMode("email"); setStep(1); }}>
            Login with Email
          </button>
        </>
      )}

      {/* PHONE FLOW */}
      {mode === "phone" && step === 1 && (
        <>
          <input
            placeholder="Enter Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <br /><br />
          <button onClick={sendPhoneOtp}>Next</button>
        </>
      )}

      {mode === "phone" && step === 2 && (
        <>
          <input
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />
          <br /><br />
          <button onClick={verifyPhoneOtp}>Verify</button>
        </>
      )}

      {/* EMAIL FLOW */}
      {mode === "email" && step === 1 && (
        <>
          <input
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <br /><br />
          <button onClick={sendEmailOtp}>Next</button>
          <br /><br />
          <button onClick={() => setStep(4)}>
            Login with Password Instead
          </button>
        </>
      )}

      {mode === "email" && step === 2 && (
        <>
          <input
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />
          <br /><br />
          <button onClick={verifyEmailOtp}>Verify</button>
        </>
      )}

      {mode === "email" && step === 3 && (
        <>
          <p>Create password</p>
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <br /><br />
          <button onClick={setUserPassword}>Set Password</button>
        </>
      )}

      {mode === "email" && step === 4 && (
        <>
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <br /><br />
          <button onClick={loginWithPassword}>Login</button>
        </>
      )}
    </div>
  );
}

export default LoginPage;
