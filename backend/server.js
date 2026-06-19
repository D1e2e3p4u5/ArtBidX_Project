const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors({
  origin: "https://art-bid-x-project.vercel.app" // Only allow your frontend
}));
app.use(express.json());

let artworksArray = [
  {
    id: 1,
    title: "The Starry Night",
    artist: "Vincent van Gogh",
    category: "Post-Impressionism",
    currentBid: 8500000,
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    title: "The Persistence of Memory",
    artist: "Salvador Dalí",
    category: "Surrealism",
    currentBid: 6200000,
    image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    title: "Mona Lisa",
    artist: "Leonardo da Vinci",
    category: "Renaissance",
    currentBid: 12000000,
    image: "https://images.unsplash.com/photo-1730652201845-095193ddb555?q=80"
  },
  {
    id: 4,
    title: "The Scream",
    artist: "Edvard Munch",
    category: "Expressionism",
    currentBid: 9500000,
    image: "https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    title: "Girl with a Pearl Earring",
    artist: "Johannes Vermeer",
    category: "Baroque",
    currentBid: 7800000,
    image: "https://images.unsplash.com/photo-1579783928621-7a13d66a62d1?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    title: "The Night Watch",
    artist: "Rembrandt van Rijn",   
    category: "Baroque",
    currentBid: 6700000,
    image: "https://images.unsplash.com/photo-1769502728430-6c814caa1699?fm=jpg&q=60&q=80"
  }
];

app.get("/artworks", (req, res) => {
  res.json(artworksArray);
});

app.post("/artworks", (req, res) => {
  const { title, artist, category, image, currentBid } = req.body;
  const newArtworkItem = {
    id: artworksArray.length + 1,
    title,
    artist,
    category,
    image,
    currentBid: parseFloat(currentBid)
  };
  artworksArray.push(newArtworkItem);
  res.status(201).json(newArtworkItem);
});

app.listen(5000, () => console.log("Backend server running on port 5000"));