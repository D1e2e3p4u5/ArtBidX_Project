<Link
  to={`/artwork/${art.id}`}
  style={{ textDecoration: "none", color: "white" }}
>
  <div
    style={{
      border: "1px solid #ddd",
      borderRadius: "10px",
      padding: "10px",
      width: "250px"
    }}
  >
    <img
      src={art.image}
      alt={art.title}
      width="100%"
    />

    <h3>{art.title}</h3>

    <p>Artist: {art.artist}</p>

    <p>Current Bid: ₹{art.currentBid}</p>
  </div>
</Link>