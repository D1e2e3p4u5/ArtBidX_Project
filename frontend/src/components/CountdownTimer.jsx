import { useState, useEffect } from "react";

function CountdownTimer({ durationInSeconds }) {
  const [timeLeft, setTimeLeft] = useState(durationInSeconds);

  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds) => {
    if (seconds <= 0) return "⚠️ Auction Ended";
    
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div style={{
      fontSize: "1.2rem",
      fontWeight: "bold",
      color: timeLeft <= 60 ? "#ef4444" : "#f59e0b", // Turns red when less than a minute remains
      marginTop: "10px"
    }}>
      ⏱️ Ends In: {formatTime(timeLeft)}
    </div>
  );
}

export default CountdownTimer;