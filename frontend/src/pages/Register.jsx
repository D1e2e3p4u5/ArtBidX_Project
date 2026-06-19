import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = (e) => {
  e.preventDefault();
  
  // 1. Get existing users list or create empty array
  const existingUsers = JSON.parse(localStorage.getItem("allUsers") || "[]");
  
  // 2. Check if email already exists
  const userExists = existingUsers.find(u => u.email === formData.email);
  if (userExists) {
    setError("❌ Account already exists! Please login.");
    return;
  }

  // 3. Add new user to the list
  const newUser = { name: formData.name, email: formData.email, password: formData.password };
  existingUsers.push(newUser);
  
  // 4. Save back to localStorage
  localStorage.setItem("allUsers", JSON.stringify(existingUsers));
  
  alert("🎉 Registered successfully! Now please login.");
  navigate("/login");
};

  return (
    <div style={{ 
      background: "#0a0a0a", 
      minHeight: "100vh", 
      display: "flex", 
      alignItems: "center", 
      justifyContent: "center",
      color: "white",
      padding: "20px"
    }}>
      <div style={{ 
        background: "#111", 
        padding: "40px", 
        borderRadius: "12px", 
        width: "100%", 
        maxWidth: "400px", 
        border: "1px solid #222",
        boxShadow: "0 10px 30px rgba(0,0,0,0.5)"
      }}>
        <h1 style={{ textAlign: "center", marginBottom: "10px", color: "#34d399" }}>ArtBidX</h1>
        <p style={{ textAlign: "center", color: "#888", marginBottom: "30px" }}>Create your account to start bidding</p>

        <form onSubmit={handleRegister}>
          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "block", marginBottom: "8px", color: "#aaa" }}>Full Name</label>
            <input 
              type="text" 
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name" 
              style={{ width: "100%", padding: "12px", background: "#1a1a1a", border: "1px solid #333", color: "white", borderRadius: "6px" }} 
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "block", marginBottom: "8px", color: "#aaa" }}>Email Address</label>
            <input 
              type="email" 
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="name@example.com" 
              style={{ width: "100%", padding: "12px", background: "#1a1a1a", border: "1px solid #333", color: "white", borderRadius: "6px" }} 
            />
          </div>

          <div style={{ marginBottom: "30px" }}>
            <label style={{ display: "block", marginBottom: "8px", color: "#aaa" }}>Password</label>
            <input 
              type="password" 
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••" 
              style={{ width: "100%", padding: "12px", background: "#1a1a1a", border: "1px solid #333", color: "white", borderRadius: "6px" }} 
            />
          </div>

          {error && <p style={{ color: "#f87171", marginBottom: "20px", textAlign: "center" }}>{error}</p>}

          <button type="submit" style={{ 
            width: "100%", 
            padding: "14px", 
            background: "#34d399", 
            color: "#000", 
            border: "none", 
            borderRadius: "6px", 
            fontWeight: "bold", 
            fontSize: "1rem",
            cursor: "pointer",
            transition: "0.2s"
          }}>
            REGISTER
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: "25px", color: "#888" }}>
          Already have an account? <Link to="/login" style={{ color: "#34d399", textDecoration: "none" }}>Login here</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;