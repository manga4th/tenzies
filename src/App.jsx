import { useState, useEffect } from "react";
import Tiles, { images } from "./Tiles";

export default function App() {
  const [selectedLogo, setSelectedLogo] = useState(null);
  const [matched, setMatched] = useState([]);
  const [wrong, setWrong] = useState(null);
  const [score, setScore] = useState(0);

  const names = [...images].sort(() => Math.random() - 0.5);

  const handleLogoClick = (name) => {
    if (!matched.includes(name)) {
      setSelectedLogo(name);
    }
  };

  const handleNameClick = (name) => {
    if (!selectedLogo || matched.includes(name)) return;

    if (selectedLogo === name) {
      setMatched([...matched, name]);
      setScore(score + 1);
      setSelectedLogo(null);
    } else {
      setWrong(name);
      setTimeout(() => {
        setWrong(null);
        setSelectedLogo(null);
      }, 700);
    }
  };

  const resetGame = () => {
    setMatched([]);
    setScore(0);
    setSelectedLogo(null);
  };

  return (
    <main className="game-container">
      <h1>Car Logo Match Game 🚗</h1>
      <h2>Score: {score}</h2>

      {matched.length === images.length && (
        <div className="win-message">
          🎉 You Win!
          <button onClick={resetGame}>Play Again</button>
        </div>
      )}

      {/* Logo Grid */}
      <div className="logo-grid">
        {images.map((item) => (
          <Tiles
            key={item.name}
            image={item.image}
            isMatched={matched.includes(item.name)}
            isSelected={selectedLogo === item.name}
            onClick={() => handleLogoClick(item.name)}
          />
        ))}
      </div>

      {/* Name Grid */}
      <div className="name-grid">
        {names.map((item) => (
          <button
            key={item.name}
            className={`name-btn
              ${matched.includes(item.name) ? "matched" : ""}
              ${wrong === item.name ? "wrong" : ""}
            `}
            onClick={() => handleNameClick(item.name)}
            disabled={matched.includes(item.name)}
          >
            {item.name}
          </button>
        ))}
      </div>
    </main>
  );
}
