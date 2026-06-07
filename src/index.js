import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import './style.css';

function Counter() {
  const [count, setCount] = useState(0);

  // Increment the counter
  const increment = () => {
    setCount(count + 1);
  };

  // Decrement the counter (prevent going below zero)
  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  // Reset the counter to zero
  const reset = () => {
    setCount(0);
  };

  return (
    <div className="counter-container">
      <div className="counter-card">
        <h1 className="counter-title">Counter Application</h1>
        
        {/* Display counter value */}
        <div className="counter-display">
          <span className="counter-value">{count}</span>
        </div>

        {/* Conditional message when counter is at minimum */}
        {count === 0 && (
          <div className="message minimum-message">
            ⚠️ Minimum limit reached
          </div>
        )}

        {/* Conditional message when counter is high */}
        {count > 10 && (
          <div className="message high-message">
            🎉 Count is getting high: {count}
          </div>
        )}

        {/* Button controls */}
        <div className="button-group">
          <button 
            onClick={decrement} 
            className="btn btn-decrement"
            disabled={count === 0}
          >
            Decrement
          </button>
          
          <button 
            onClick={reset} 
            className="btn btn-reset"
          >
            Reset
          </button>
          
          <button 
            onClick={increment} 
            className="btn btn-increment"
          >
            Increment
          </button>
        </div>

        {/* Counter status */}
        <div className="counter-status">
          <p>Current Count: <strong>{count}</strong></p>
          <p className="status-info">
            {count === 0 && 'Counter is at minimum'}
            {count > 0 && count <= 5 && 'Counter is low'}
            {count > 5 && count <= 10 && 'Counter is moderate'}
            {count > 10 && 'Counter is high'}
          </p>
        </div>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Counter />);


