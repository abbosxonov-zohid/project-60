import { useReducer, useState } from "react";

function reducer(state, action) {
  if (action.type === "INC") {
    return state + 1;
  }

  if (action.type === "DEC") {
    return state - 1;
  }

  return state;
}

function App() {
  const [count, dispatch] = useReducer(reducer, 0);
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  function showResult(e) {
    e.preventDefault();
    if (text.trim() === "") {
      setError("Matn kiriting!");

      setTimeout(() => {
        setError("");
      }, 2000);

      return;
    }

    setResult(text);
    setText("");
    setError("");
  }

  return (
    <div className="container p-3 text-center">
      <div className="box">
        <form onSubmit={showResult}>
          <input
            type="text"
            value={text}
            maxLength={20}
            onChange={(e) => setText(e.target.value)}
          />
          <br />
          <br />
          <button onClick={showResult}>Natija</button>
          <br />
          <h2>{result}</h2>
          {error && <p style={{ color: "red" }}>{error}</p>}
        </form>
      </div>

      <h1>{count}</h1>

      <button onClick={() => dispatch({ type: "INC" })}>+</button>
      <button onClick={() => dispatch({ type: "DEC" })}>-</button>
    </div>
  );
}

export default App;
