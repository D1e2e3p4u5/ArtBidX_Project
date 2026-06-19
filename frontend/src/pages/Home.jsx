import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const artists = [
    {
      id: 1,
      name: "Vincent van Gogh",
      specialty: "Post-Impressionism",
      bio: "Famous for his heavy, emotional brushstrokes and vibrant colors. Creator of 'The Starry Night'.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&h=256&q=80"
    },
    {
      id: 2,
      name: "Salvador Dalí",
      specialty: "Surrealism",
      bio: "Renowned for his bizarre, dream-like imagery and drafting iconic melting clocks.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=256&h=256&q=80"
    },
    {
      id: 3,
      name: "Leonardo da Vinci",
      specialty: "High Renaissance",
      bio: "The ultimate polymath who conceptualized inventions and painted the world-famous 'Mona Lisa'.",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=256&h=256&q=80"
    },
    {
      id: 4,
      name: "Edvard Munch",
      specialty: "Expressionism",
      bio: "Known for his iconic painting 'The Scream' and his exploration of human emotions.",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=256&h=256&q=80"
    },
    {
      id: 5,
      name: "Johannes Vermeer",
      specialty: "Baroque",
      bio: "Famous for his meticulous and luminous paintings, particularly 'Girl with a Pearl Earring'.",
      image: "https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&w=256&h=256&q=80"
    },
    {
      id: 6,
      name: "Rembrandt van Rijn",
      specialty: "Baroque",
      bio: "Renowned for his dramatic use of light and shadow, and his powerful portraits.",
      image: "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?auto=format&fit=crop&w=600&q=80pg/640px-Rembrandt_Self-Portrait.jpg"
    }
  ];

  const scrollToArtists = () => {
    document.getElementById("artists-section").scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={{ background: "#111827", minHeight: "100vh", color: "white" }}>
      {/* Hero Section */}
      <section style={{
        height: "75vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "0 20px"
      }}>
        <h1 style={{ fontSize: "4rem", margin: "0 0 10px 0" }}>ArtBidX</h1>
        <h2 style={{ fontSize: "1.8rem", color: "#9ca3af", fontWeight: "normal" }}>
          Online Art Gallery & Live Auction House
        </h2>
        <p style={{ maxWidth: "600px", color: "#6b7280", marginTop: "10px" }}>
          Discover unique artworks, place live bids, and own masterpieces from legendary creators worldwide.
        </p>
        
        <button 
          onClick={scrollToArtists}
          style={{ 
            marginTop: "30px", 
            padding: "12px 24px", 
            border: "none", 
            borderRadius: "8px", 
            background: "#10b981",
            color: "white",
            fontWeight: "bold",
            fontSize: "1rem",
            cursor: "pointer"
          }}
        >
          Meet Our Artists ↓
        </button>
      </section>

      <hr style={{ border: "0", height: "1px", background: "#1f2937", margin: "0 40px" }} />

      {/* Artists Roster Section */}
      <section id="artists-section" style={{ padding: "60px 40px 80px 40px" }}>
        <h2 style={{ fontSize: "2.2rem", textAlign: "center", marginBottom: "10px" }}>Featured Creators</h2>
        <p style={{ textAlign: "center", color: "#9ca3af", marginBottom: "40px" }}>
          The brilliant minds behind our current live bidding collections.
        </p>

        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          flexWrap: "wrap"
        }}>
          {artists.map((artist) => (
            <div 
              key={artist.id}
              style={{
                background: "#1f2937",
                borderRadius: "12px",
                width: "280px",
                padding: "20px",
                textAlign: "center",
                boxShadow: "0 4px 6px rgba(0, 0, 0, 0.2)"
              }}
            >
              <img 
                src={artist.image} 
                alt={artist.name} 
                style={{
                  width: "120px",
                  height: "120px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  marginBottom: "15px",
                  border: "3px solid #3b82f6",
                  background: "#374151"
                }}
              />
              <h3 style={{ margin: "5px 0" }}>{artist.name}</h3>
              <span style={{ 
                fontSize: "0.85rem", 
                background: "#374151", 
                color: "#60a5fa", 
                padding: "3px 10px", 
                borderRadius: "20px",
                fontWeight: "bold"
              }}>
                {artist.specialty}
              </span>
              <p style={{ fontSize: "0.9rem", color: "#9ca3af", marginTop: "15px", lineHeight: "1.4" }}>
                {artist.bio}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;