import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import "./login.css";

function EnterName() {
  const [name, setName] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const phone = localStorage.getItem("loginPhone");

  const handleSubmit = async () => {
    try {
      const res = await api.post("/auth/complete-phone-signup", {
        phone,
        name,
      });

      login(res.data);
      localStorage.removeItem("loginPhone");
      navigate("/");

    } catch (err) {
      alert("Enter valid name");
    }
  };

  return (
    <div className="login-container">
      <h2>Enter Your Name</h2>

      <input
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={handleSubmit}>Continue</button>
    </div>
  );
}

export default EnterName;
