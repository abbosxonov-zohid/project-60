import React, { useEffect, useState } from "react";

export default function Card({ title, level }) {
  const [name, setName] = useState("");

  useEffect(() => {
    const savedName = localStorage.getItem("name");

    if (savedName) {
      setName(savedName);
    } else {
      const userName = prompt("Ismingizni kiriting");
      if (userName) {
        setName(userName);
        localStorage.setItem("name", userName);
      }
    }
  }, []);

  return (
    <>
      <div className="card text-border m-3 p-2 bg-info">
        <h1>Salom {name}</h1>
        <h2>Card</h2>
        <h3 className="text-success">{title}</h3>
        <p>
          Daraja: <b>{level}</b>
        </p>
      </div>
    </>
  );
}
