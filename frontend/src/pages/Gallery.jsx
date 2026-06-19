import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Gallery() {
  const [artworks, setArtworks] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    // Change localhost to your actual Render backend URL
    axios.get("https://artbidx-project.onrender.com/artworks")
      .then((res) => setArtworks(res.data))
      .catch((err) => console.log(err));
  }, []);

  const filteredArt = artworks.filter(art => 
    art.title.toLowerCase().includes(search.toLowerCase()) ||
    (art.category && art.category.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div style={{ padding: "40px", background: "#111827", minHeight: "100vh" }}>
      <h1 style={{ textAlign: "center", color: "#ffffff", marginBottom: "40px" }}>ArtBidX Gallery</h1>

      <div style={{ maxWidth: "600px", margin: "0 auto 30px" }}>
        <input 
          placeholder="Search art by name or category..." 
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "12px", width: "100%", borderRadius: "8px", border: "1px solid #374151", background: "#1f2937", color: "white" }} 
        />
      </div>
      
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "30px", maxWidth: "1200px", margin: "0 auto" }}>
        {filteredArt.map((art) => (
          <Link key={art.id} to={`/artwork/${art.id}`} style={{ textDecoration: "none" }}>
            <div style={{ background: "#1f2937", borderRadius: "16px", padding: "20px", border: "1px solid #374151" }}>
              <img src={art.image} alt={art.title} style={{ width: "100%", height: "200px", objectFit: "cover", borderRadius: "12px" }} />
              <h3 style={{ margin: "16px 0 8px", color: "#ffffff" }}>{art.title}</h3>
              <p style={{ fontWeight: "bold", color: "#10b981" }}>₹{Number(art.currentBid).toLocaleString()}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Gallery;