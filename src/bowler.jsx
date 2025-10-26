// src/Bowler.jsx
import { useState } from "react";

export default function Bowler() {
  // state গুলি:
  // overs = সম্পূর্ণ ওভার সংখ্যা (যেমন 2 overs)
  // balls = ওই ওভারের ভেতরের বল (0..5)
  // totalBalls = মোট বোল করা বল (optionally useful)
  const [overs, setOvers] = useState(0);
  const [balls, setBalls] = useState(0);
  const [totalBalls, setTotalBalls] = useState(0);

  // যখন বোল দেওয়া হবে
  const handleBall = () => {
    // মোট বল 1 বাড়াও
    setTotalBalls(prev => prev + 1);

    // যদি এই ক্লিকে balls 5 ছিল (অর্থাৎ এই ক্লিক করে 6 হবে),
    // তাহলে ওভার এক বাড়াবে আর balls রিসেট হবে 0 এ।
    setBalls(prevBalls => {
      if (prevBalls === 5) {
        // 6th ball -> complete an over
        setOvers(prevOvers => prevOvers + 1);
        return 0; // reset balls for new over
      } else {
        return prevBalls + 1;
      }
    });
  };

  // রিসেট বাটন — সব কিছুকে শূন্য করে দেবে
  const handleReset = () => {
    setOvers(0);
    setBalls(0);
    setTotalBalls(0);
  };

  return (
    <div style={{ border: '2px solid purple', padding: '10px', margin: '10px' }}>
      <h2>Bowler Component</h2>

      {/* ওভার ও বল দেখানো */}
      <p>Overs: {overs}</p>
      <p>Balls in current over: {balls} / 6</p>
      <p>Total balls bowled: {totalBalls}</p>

      {/* বাটন গুলি */}
      <button onClick={handleBall}>Ball ➕</button>
      <button onClick={handleReset}>Reset</button>
    </div>
  );
}
