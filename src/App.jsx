import { useState } from "react";
import "./App.css";

function App() {
  const choices = ["Rock", "Paper", "Scissors"];

  const [userChoice, setUserChoice] = useState("");
  const [computerChoice, setComputerChoice] = useState("");
  const [result, setResult] = useState("");
  const [userScore, setUserScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);

  function playGame(choice) {
    const randomChoice = choices[Math.floor(Math.random() * 3)];

    setUserChoice(choice);
    setComputerChoice(randomChoice);

    if (choice === randomChoice) {
      setResult("🤝 It's a Draw!");
    } else if (
      (choice === "Rock" && randomChoice === "Scissors") ||
      (choice === "Paper" && randomChoice === "Rock") ||
      (choice === "Scissors" && randomChoice === "Paper")
    ) {
      setResult("🎉 You Win!");
      setUserScore((score) => score + 1);
    } else {
      setResult("💻 Computer Wins!");
      setComputerScore((score) => score + 1);
    }
  }

  function resetGame() {
    setUserChoice("");
    setComputerChoice("");
    setResult("");
    setUserScore(0);
    setComputerScore(0);
  }

  return (
    <div className="container">
      <h1>✊ Rock Paper Scissors ✋</h1>

      <div className="scoreboard">
        <div>
          <h2>You</h2>
          <p>{userScore}</p>
        </div>

        <div>
          <h2>Computer</h2>
          <p>{computerScore}</p>
        </div>
      </div>

      <div className="buttons">
        <button onClick={() => playGame("Rock")}>🪨 Rock</button>
        <button onClick={() => playGame("Paper")}>📄 Paper</button>
        <button onClick={() => playGame("Scissors")}>✂️ Scissors</button>
      </div>

      <div className="result">
        <h3>Your Choice</h3>
        <p>{userChoice || "-"}</p>

        <h3>Computer Choice</h3>
        <p>{computerChoice || "-"}</p>

        <h2>{result}</h2>
      </div>

      <button className="reset" onClick={resetGame}>
        Reset Game
      </button>
    </div>
  );
}

export default App;