import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import CountdownTimer from "../components/CountdownTimer";

function ArtworkDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [artwork, setArtwork] = useState(null);
  const [bidAmount, setBidAmount] = useState("");
  const [message, setMessage] = useState("");
  const [isAuctionOver, setIsAuctionOver] = useState(false);

  useEffect(() => {
    // GATEKEEPER: Check if logged in
    const user = localStorage.getItem("currentUser");
    if (!user) {
      alert("Please register or log in to view artwork details and place bids!");
      navigate("/register");
      return;
    }

    // POINT TO RENDER BACKEND
    axios.get("https://artbidx-project.onrender.com/artworks")
      .then((res) => {
        const selectedArt = res.data.find((item) => item.id === parseInt(id));
        setArtwork(selectedArt ? { ...selectedArt, bids: selectedArt.bids || [] } : null);
      })
      .catch((err) => {
        console.error(err);
        setMessage("❌ Server Error: Unable to fetch data");
      });
  }, [id, navigate]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAuctionOver(true);
    }, 3600000);
    return () => clearTimeout(timer);
  }, []);

  const handlePlaceBid = (e) => {
    e.preventDefault();
    const numericBid = parseFloat(bidAmount);
    
    if (!bidAmount || numericBid <= artwork.currentBid) {
      setMessage(`❌ Must be higher than ₹${artwork.currentBid.toLocaleString("en-IN")}`);
      return;
    }

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    const newBid = { 
      user: currentUser ? currentUser.name : "Anonymous", 
      amount: numericBid, 
      time: new Date().toLocaleTimeString() 
    };

    const updatedBids = [newBid, ...artwork.bids];
    setArtwork({ ...artwork, currentBid: numericBid, bids: updatedBids });

    const allBids = JSON.parse(localStorage.getItem("myBids") || "[]");
    localStorage.setItem("myBids", JSON.stringify([...allBids, { ...newBid, title: artwork.title }]));

    setBidAmount("");
    setMessage("🎉 Bid successful!");
  };

  const handleAddToWishlist = () => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
    if (wishlist.find(item => item.id === artwork.id)) {
      setMessage("ℹ️ Already in your wishlist!");
      return;
    }
    const newItem = { id: artwork.id, title: artwork.title, image: artwork.image };
    localStorage.setItem("wishlist", JSON.stringify([...wishlist, newItem]));
    setMessage("⭐ Added to wishlist!");
  };

  if (!artwork) return <div style={{ padding: "40px", color: "white" }}>{message || "Loading..."}</div>;

  return (
    <div style={{ background: "#0a0a0a", minHeight: "100vh", color: "white", padding: "40px 20px" }}>
      <div style={{ maxWidth: "1000px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "50px" }}>
        
        {/* LEFT COLUMN */}
        <div>
          <img src={artwork.image} alt={artwork.title} style={{ width: "100%", borderRadius: "12px", border: "1px solid #333" }} />
          
          <div style={{ marginTop: "40px", background: "#111", padding: "20px", borderRadius: "8px" }}>
            <h3 style={{ marginBottom: "20px" }}>Auction History</h3>
            {artwork.bids.length > 0 ? (
              artwork.bids.map((bid, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #222" }}>
                  <span style={{ color: "#aaa" }}>{bid.user}</span>
                  <span style={{ color: "#34d399", fontWeight: "bold" }}>₹{bid.amount.toLocaleString()}</span>
                </div>
              ))
            ) : (
              <p style={{ color: "#666", fontStyle: "italic" }}>No bids placed yet.</p>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div>
          <h1 style={{ fontSize: "2.5rem" }}>{artwork.title}</h1>
          
          <p style={{ color: "#888", fontSize: "1.2rem", marginBottom: "20px" }}>
            Artist: <span style={{ color: "#fff" }}>{artwork.artist || "Unknown Artist"}</span>
          </p>

          {(isAuctionOver || document.body.innerText.includes("Auction Ended")) && (
            <div style={{ background: "#059669", padding: "20px", textAlign: "center", borderRadius: "8px", marginBottom: "20px" }}>
              <h2>🎉 Auction Ended!</h2>
              <p>Winner: {artwork.bids.length > 0 ? artwork.bids[0].user : "None"} (Winning Bid: ₹{artwork.currentBid.toLocaleString()})</p>
            </div>
          )}

          {!isAuctionOver && !document.body.innerText.includes("Auction Ended") && (
            <>
              <div style={{ marginBottom: "20px" }}>
                <CountdownTimer durationInSeconds={3600} />
              </div>
              <div style={{ margin: "30px 0", padding: "20px", background: "#161616", borderRadius: "8px" }}>
                <p style={{ color: "#888" }}>Current Highest Bid</p>
                <h2 style={{ fontSize: "2rem", color: "#34d399" }}>₹{artwork.currentBid.toLocaleString("en-IN")}</h2>
              </div>
              <form onSubmit={handlePlaceBid}>
                <input type="number" value={bidAmount} onChange={(e) => setBidAmount(e.target.value)} 
                       placeholder="Enter your bid amount" style={{ width: "100%", padding: "15px", background: "#111", border: "1px solid #333", color: "white", borderRadius: "4px" }} />
                <button type="submit" style={{ width: "100%", marginTop: "10px", padding: "15px", background: "#fff", color: "#000", border: "none", borderRadius: "4px", fontWeight: "bold", cursor: "pointer" }}>
                  PLACE BID
                </button>
              </form>
              
              <button 
                onClick={handleAddToWishlist}
                style={{ width: "100%", marginTop: "10px", padding: "15px", background: "#333", color: "white", border: "none", borderRadius: "4px", fontWeight: "bold", cursor: "pointer" }}
              >
                ADD TO WISHLIST
              </button>
            </>
          )}
          {message && <p style={{ marginTop: "15px", color: message.includes("❌") ? "#f87171" : "#34d399" }}>{message}</p>}
        </div>
      </div>
    </div>
  );
}

export default ArtworkDetails;