import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const currentUserRaw = localStorage.getItem("currentUser");
  const user = currentUserRaw ? JSON.parse(currentUserRaw) : null;

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  // Shared styles for nav links to keep them clean
  const navLinkStyle = { color: "#9ca3af", textDecoration: "none", fontSize: "0.95rem" };

  return (
    <nav style={{
      background: "#111827",
      padding: "15px 30px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      borderBottom: "1px solid #1f2937"
    }}>
      <div style={{ display: "flex", gap: "25px", alignItems: "center" }}>
        <Link to="/" style={{ color: "white", textDecoration: "none", fontWeight: "bold", fontSize: "1.2rem" }}>
          🎨 ArtBidX
        </Link>
        <Link style={navLinkStyle} to="/gallery">Gallery</Link>
        <Link style={navLinkStyle} to="/profile">My Profile</Link>
        <Link style={navLinkStyle} to="/admin">Admin Panel</Link>
      </div>

      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        {user ? (
          <>
            <span style={{ color: "#10b981", fontSize: "0.95rem" }}>Welcome, {user.name}!</span>
            <button 
              onClick={handleLogout}
              style={{
                background: "#ef4444",
                color: "white",
                border: "none",
                padding: "8px 16px",
                borderRadius: "5px",
                cursor: "pointer",
                fontWeight: "bold"
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link style={{ color: "white", textDecoration: "none" }} to="/login">Login</Link>
            <Link style={{ 
              color: "white", 
              textDecoration: "none", 
              background: "#34d399", 
              padding: "8px 16px", 
              borderRadius: "5px" 
            }} to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;