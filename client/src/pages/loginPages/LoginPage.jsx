import { useNavigate } from "react-router-dom";
import "./login.css";

function LoginPage() {
  const navigate = useNavigate();

  return (
    <div className="login-container">
      <h2>Login</h2>

      <button onClick={() => navigate("/phone-login")}>
        Continue with Phone
      </button>

      <button onClick={() => navigate("/email-login")}>
        Login with Email
      </button>
    </div>
  );
}

export default LoginPage;
