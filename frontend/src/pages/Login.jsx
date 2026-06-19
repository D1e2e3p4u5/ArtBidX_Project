import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
  e.preventDefault();
  
  // 1. Get all registered users
  const allUsers = JSON.parse(localStorage.getItem("allUsers") || "[]");
  
  // 2. Find the user
  const foundUser = allUsers.find(u => u.email === email && u.password === password);
  
  if (foundUser) {
    // 3. Set the current session
    localStorage.setItem("currentUser", JSON.stringify(foundUser));
    navigate("/gallery");
  } else {
    setError("❌ Invalid email or password. Please register first!");
  }
};
  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "85vh",
      background: "#0a0a0a",
      color: "white"
    }}>
      <form onSubmit={handleLogin} style={{
        background: "#111",
        padding: "40px",
        borderRadius: "10px",
        border: "1px solid #222",
        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.5)",
        width: "350px",
        display: "flex",
        flexDirection: "column",
        gap: "15px"
      }}>
        <h2 style={{ textAlign: "center", margin: "0 0 10px 0", color: "#34d399" }}>Sign In to ArtBidX</h2>

        {error && <p style={{ color: "#c24949", fontSize: "0.9rem", margin: 0 }}>{error}</p>}

        <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
          <label style={{ fontSize: "0.9rem", color: "#9ca3af" }}>Email Address</label>
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              padding: "10px",
              borderRadius: "5px",
              border: "1px solid #333",
              background: "#1a1a1a",
              color: "white"
            }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
          <label style={{ fontSize: "0.9rem", color: "#9ca3af" }}>Password</label>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              padding: "10px",
              borderRadius: "5px",
              border: "1px solid #333",
              background: "#1a1a1a",
              color: "white"
            }}
          />
        </div>

        <button type="submit" style={{
          padding: "12px",
          background: "#34d399",
          color: "#000",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          fontWeight: "bold",
          marginTop: "10px"
        }}>
          Sign In
        </button>

        <p style={{ fontSize: "0.9rem", textAlign: "center", color: "#888", margin: "10px 0 0 0" }}>
          New to the platform? <Link to="/register" style={{ color: "#34d399", textDecoration: "none" }}>Create an account</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;