import React, { useState } from 'react';
import './App.css';

function App() {
  const [numDice, setNumDice] = useState(2);
  const [diceValues, setDiceValues] = useState([1, 1]);
  const [history, setHistory] = useState([]);

  // Dice face characters
  const diceFaces = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];

  const rollDice = () => {
    // Generate random values for each die
    const newValues = Array.from({ length: numDice }, () => 
      Math.floor(Math.random() * 6) + 1
    );
    
    setDiceValues(newValues);
    
    // Add to history
    const total = newValues.reduce((sum, val) => sum + val, 0);
    setHistory([{ values: newValues, total }, ...history].slice(0, 10));
  };

  const changeNumDice = (num) => {
    setNumDice(num);
    setDiceValues(Array(num).fill(1));
  };

  const getTotal = () => {
    return diceValues.reduce((sum, val) => sum + val, 0);
  };

  const getMostCommon = () => {
    if (history.length === 0) return 'N/A';
    
    const allNumbers = history.flatMap(roll => roll.values);
    const counts = {};
    allNumbers.forEach(num => counts[num] = (counts[num] || 0) + 1);
    
    const mostCommon = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
    return mostCommon ? `${diceFaces[mostCommon[0] - 1]} (${mostCommon[1]} times)` : 'N/A';
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🎲 Dice Roller 🎲</h1>
        
        <div className="dice-selector">
          <p>How many dice?</p>
          <div className="number-buttons">
            {[1, 2, 3, 4, 5, 6].map(num => (
              <button
                key={num}
                onClick={() => changeNumDice(num)}
                className={`num-btn ${numDice === num ? 'active' : ''}`}
              >
                {num}
              </button>
            ))}
          </div>
        </div>

        <div className="dice-display">
          {diceValues.map((value, index) => (
            <div key={index} className="die">
              {diceFaces[value - 1]}
            </div>
          ))}
        </div>

        <div className="total-display">
          <h2>Total: {getTotal()}</h2>
        </div>

        <button onClick={rollDice} className="roll-button">
          🎲 ROLL! 🎲
        </button>

        {history.length > 0 && (
          <div className="stats">
            <h3>Statistics</h3>
            <p>Total Rolls: {history.length}</p>
            <p>Most Common: {getMostCommon()}</p>
          </div>
        )}

        {history.length > 0 && (
          <div className="history">
            <h3>Roll History (Last 10)</h3>
            {history.map((roll, index) => (
              <div key={index} className="history-item">
                <span className="history-number">#{history.length - index}</span>
                <span className="history-dice">
                  {roll.values.map((val, i) => (
                    <span key={i}>{diceFaces[val - 1]} </span>
                  ))}
                </span>
                <span className="history-total">= {roll.total}</span>
              </div>
            ))}
          </div>
        )}
      </header>
    </div>
  );
}

export default App;
