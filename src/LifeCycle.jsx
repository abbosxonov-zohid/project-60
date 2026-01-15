import React, { useState, useEffect } from "react";
// Lifecycle
export default function Life() {
  const [count, setCount] = useState(0);
  const [capital, setCapital] = useState();

  // Mount - Component ekranga ko'rinadi
  // Update - state/props ma'lumot o'zgaradi
  // Unmount - component ekrandan o'chadi

  // useEffect - renderdan so'ng ishga tushadi

  // Render ichida:
  // API
  // Timerlardan foydalanmaymiz
  // DOM

  useEffect(() => {
    console.log("render");

    return () => console.log("unmounting");
  }, [capital]);

  // useEffect (() => {},[]) --> Mount
  // useEffect (() => {},[count]) - Update

  return (
    <>
      <h1>{count}</h1>

      <button onClick={() => setCount(count + 1)}>+</button>

      <div>
        <button
          onClick={() => {
            setCapital("Tashkent");
          }}
        >
          Uzbekistan
        </button>
        <button
          onClick={() => {
            setCapital("Pekin");
          }}
        >
          China
        </button>
        <button
          onClick={() => {
            setCapital("Astana");
          }}
        >
          Kazakistan
        </button>

        <h3>{capital}</h3>
      </div>
    </>
  );
}
