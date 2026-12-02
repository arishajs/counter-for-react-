
import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="main-container">
      <div className="counter-card">

        <div className="icon">✦</div>

        <p className="subtitle">SIMPLE & INTERACTIVE</p>

        <h1>React Counter</h1>

        <p className="description">
          Keep track of every count!
        </p>

        <div className="count-box">
          <span>{count}</span>
        </div>

        <div className="button-group">
        <button
  className="btn decrease"
  onClick={() => setCount(Math.max(0, count - 1))}
>
  −
</button>

          <button
            className="btn reset"
            onClick={() => setCount(0)}
          >
            ↻
          </button>

          <button
            className="btn increase"
            onClick={() => setCount(count + 1)}
          >
            +
          </button>
        </div>

        <p className="footer-text">
          Built with ❤️ using React & useState
        </p>

      </div>
    </div>
  );
}

export default App;
