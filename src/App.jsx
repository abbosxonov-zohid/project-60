import { useState } from "react";
import "./App.css";
import Card from "./Card";

function App() {
  const [count, setCount] = useState(0);

  const incNum = () => {
    setCount(count + 1);
  };

  const decNum = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  const userName = "Ali";

  const Alert = () => {
    alert("Bosildi");
  };

  return (
    <>
      <div
        style={{
          textAlign: "center",
          border: "5px solid green",
          padding: "50px",
        }}
      >
        <h1>Counter App</h1>
        <h1>{count}</h1>

        <button style={{ margin: "10px" }} onClick={incNum}>
          ➕
        </button>
        <button style={{ margin: "10px" }} onClick={decNum}>
          ➖
        </button>
        <button style={{ margin: "10px" }} onClick={reset}>
          Reset
        </button>
      </div>
      <div>
        <h1> Card</h1>
        <button onClick={Alert}>Bos</button>
        <Card title="React darslari" level="Middle" />
        <Card title="Redux darslari" level="Junior +" />
      </div>
    </>
  );
}

export default App;
