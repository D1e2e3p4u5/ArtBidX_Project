import { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom"; // Added useNavigate

function Profile() {
  const [myBids, setMyBids] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const navigate = useNavigate(); // Hook for redirection

  useEffect(() => {
    // GATEKEEPER: Redirect to register if no user is found
    const user = localStorage.getItem("currentUser");
    if (!user) {
      navigate("/register");
      return;
    }

    // 1. Load User Data
    const savedBids = JSON.parse(localStorage.getItem("myBids") || "[]");
    const savedWishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
    setMyBids(savedBids);
    setWishlist(savedWishlist);

    // 2. Fetch New Arrivals for the highlight bar
    axios.get("http://localhost:5000/artworks")
      .then(res => {
        const latest = [...res.data]
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
          .slice(0, 3);
        setNewArrivals(latest);
      })
      .catch(err => console.log("Error loading arrivals", err));
  }, [navigate]);

  const handleDeleteBid = (index) => {
    const updatedBids = myBids.filter((_, i) => i !== index);
    setMyBids(updatedBids);
    localStorage.setItem("myBids", JSON.stringify(updatedBids));
  };

  const handleRemoveFromWishlist = (id) => {
    const updatedWishlist = wishlist.filter((item) => item.id !== id);
    setWishlist(updatedWishlist);
    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
  };

  return (
    <div style={{ padding: "60px 20px", background: "#0a0a0a", minHeight: "100vh", color: "white" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <h1>My Profile</h1>

        {/* --- Newest Arrivals (View Only - No Buttons) --- */}
        <h2 style={{ marginTop: "60px", fontSize: "1.5rem" }}>🆕 Newest on the Platform</h2>
        <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
          {newArrivals.map(art => (
            <Link key={art.id} to={`/artwork/${art.id}`} style={{ textDecoration: "none" }}>
              <div style={{ background: "#111", padding: "10px", borderRadius: "8px", border: "1px solid #222", width: "160px" }}>
                <img src={art.image} style={{ width: "100%", height: "90px", objectFit: "cover", borderRadius: "4px" }} />
                <p style={{ color: "white", fontSize: "0.85rem", marginTop: "8px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{art.title}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* --- Auction Activity Section --- */}
        <h2 style={{ marginTop: "60px" }}>My Auction Activity</h2>
        {myBids.length > 0 ? (
          <div style={{ background: "#111", borderRadius: "12px", overflow: "hidden" }}>
            {myBids.map((item, index) => (
              <div key={index} style={{ padding: "20px", borderBottom: "1px solid #222", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <span style={{ fontWeight: "bold" }}>{item.title}</span>
                  <div style={{ color: "#34d399" }}>₹{item.amount.toLocaleString()}</div>
                </div>
                <button onClick={() => handleDeleteBid(index)} style={{ background: "#ef4444", border: "none", color: "white", padding: "8px 12px", borderRadius: "4px", cursor: "pointer" }}>Delete</button>
              </div>
            ))}
          </div>
        ) : (<p style={{ color: "#666" }}>No active bids.</p>)}

        {/* --- Wishlist Section --- */}
        <h2 style={{ marginTop: "60px" }}>My Wishlist</h2>
        {wishlist.length > 0 ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "20px" }}>
            {wishlist.map((item) => (
              <div key={item.id} style={{ padding: "15px", background: "#111", borderRadius: "8px", border: "1px solid #222" }}>
                <img src={item.image} alt={item.title} style={{ width: "100%", height: "120px", objectFit: "cover", borderRadius: "4px" }} />
                <p style={{ margin: "10px 0", fontWeight: "bold" }}>{item.title}</p>
                <button onClick={() => handleRemoveFromWishlist(item.id)} style={{ background: "#333", color: "white", border: "none", padding: "8px", width: "100%", borderRadius: "4px", cursor: "pointer" }}>Remove</button>
              </div>
            ))}
          </div>
        ) : (<p style={{ color: "#666" }}>Your wishlist is empty.</p>)}
        
      </div>
    </div>
  );
}

export default Profile;