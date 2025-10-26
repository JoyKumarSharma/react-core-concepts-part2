import { useState } from "react";

export default function Batsman() {
  const [runs, setRuns] = useState(0);
  const [sixes, setSixes] = useState(0);

  const handleSingle = () => {
    const updatedRuns = runs + 1;
    setRuns(updatedRuns);
  };

  const handleFour = () => {
    const updatedRuns = runs + 4;
    setRuns(updatedRuns);
  };

  const handleSix = () => {
    const updatedRuns = runs + 6;
    const updatedSixes = sixes + 1;
    setSixes(updatedSixes);
    setRuns(updatedRuns);
  };

  return (
    <div style={{ border: '2px solid green', padding: '10px', margin: '10px' }}>
      <h2>This is Batsman Component</h2>
      {runs >= 50 && <p>🎉 You Scored 50+ Runs!</p>}
      <h3>Runs: {runs}</h3>
      <h4>Sixes: {sixes}</h4>

      <button onClick={handleSingle}>Single</button>
      <button onClick={handleFour}>Four</button>
      <button onClick={handleSix}>Six</button>
    </div>
  );
}
