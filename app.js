import React, { useState } from "react";
import "./App.css";

export default function App() {
  // Initial vote counts for each option
  const [votes, setVotes] = useState({
    OptionA: 0,
    OptionB: 0,
    OptionC: 0,
  });

  // Function to handle voting
  const handleVote = (option) => {
    setVotes({ ...votes, [option]: votes[option] + 1 });
  };

  return (
    <div className="App">
      <h1>🗳️ Simple Voting App</h1>
      <p>Click a button to cast your vote!</p>

      <div className="options">
        <button onClick={() => handleVote("OptionA")}>Vote for Option A</button>
        <button onClick={() => handleVote("OptionB")}>Vote for Option B</button>
        <button onClick={() => handleVote("OptionC")}>Vote for Option C</button>
      </div>

      <h2>Results:</h2>
      <ul>
        <li>Option A: {votes.OptionA} votes</li>
        <li>Option B: {votes.OptionB} votes</li>
        <li>Option C: {votes.OptionC} votes</li>
      </ul>
    </div>
  );
}
