import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");
  const [currentBid, setCurrentBid] = useState("");
  const [message, setMessage] = useState("");
  
  const navigate = useNavigate();

  const handleAddArtwork = (e) => {
    e.preventDefault();

    if (!title || !artist || !category || !image || !currentBid) {
      setMessage("❌ Please fill out all fields.");
      return;
    }

    const newArtwork = {
      title,
      artist,
      category,
      image,
      currentBid: parseFloat(currentBid),
    };

    // Post the new artwork data directly to your Node.js backend server
    axios
      .post("http://localhost:5000/artworks", newArtwork)
      .then((res) => {
        setMessage("🎉 Artwork added to the live gallery successfully!");
        // Clear out form inputs
        setTitle("");
        setArtist("");
        setCategory("");
        setImage("");
        setCurrentBid("");
        
        // Redirect to gallery to show off the new item after a brief delay
        setTimeout(() => navigate("/gallery"), 1500);
      })
      .catch((err) => {
        console.log(err);
        setMessage("❌ Failed to add artwork. Is the backend server running?");
      });
  };

  return (
    <div style={{ padding: "40px", maxWidth: "500px", margin: "0 auto", color: "white" }}>
      <h1 style={{ color: "#f3f4f6", textAlign: "center" }}>Admin Panel</h1>
      <p style={{ textAlign: "center", color: "#9ca3af", marginBottom: "30px" }}>
        Launch new masterpieces into the live auction gallery grid.
      </p>

      {message && (
        <div style={{
          padding: "12px",
          borderRadius: "6px",
          background: message.includes("❌") ? "#7f1d1d" : "#064e3b",
          color: "white",
          fontWeight: "bold",
          marginBottom: "20px",
          textAlign: "center"
        }}>
          {message}
        </div>
      )}

      <form onSubmit={handleAddArtwork} style={{
        background: "#1f2937",
        padding: "30px",
        borderRadius: "10px",
        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.3)",
        display: "flex",
        flexDirection: "column",
        gap: "15px"
      }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
          <label style={{ color: "#9ca3af", fontSize: "0.9rem" }}>Artwork Title</label>
          <input
            type="text"
            placeholder="e.g., Midnight Abstract"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ padding: "10px", borderRadius: "5px", border: "1px solid #4b5563", background: "#374151", color: "white" }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
          <label style={{ color: "#9ca3af", fontSize: "0.9rem" }}>Artist Name</label>
          <input
            type="text"
            placeholder="e.g., Pablo Picasso"
            value={artist}
            onChange={(e) => setArtist(e.target.value)}
            style={{ padding: "10px", borderRadius: "5px", border: "1px solid #4b5563", background: "#374151", color: "white" }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
          <label style={{ color: "#9ca3af", fontSize: "0.9rem" }}>Category</label>
          <input
            type="text"
            placeholder="e.g., Oil Painting, Sculpture"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{ padding: "10px", borderRadius: "5px", border: "1px solid #4b5563", background: "#374151", color: "white" }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
          <label style={{ color: "#9ca3af", fontSize: "0.9rem" }}>Artwork Image URL</label>
          <input
            type="text"
            placeholder="https://picsum.photos/302"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            style={{ padding: "10px", borderRadius: "5px", border: "1px solid #4b5563", background: "#374151", color: "white" }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
          <label style={{ color: "#9ca3af", fontSize: "0.9rem" }}>Starting / Current Bid (₹)</label>
          <input
            type="number"
            placeholder="25000"
            value={currentBid}
            onChange={(e) => setCurrentBid(e.target.value)}
            style={{ padding: "10px", borderRadius: "5px", border: "1px solid #4b5563", background: "#374151", color: "white" }}
          />
        </div>

        <button type="submit" style={{
          padding: "12px",
          background: "#3b82f6",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          fontWeight: "bold",
          marginTop: "10px",
          fontSize: "1rem"
        }}>
          Publish Artwork
        </button>
      </form>
    </div>
  );
}

export default AdminDashboard;