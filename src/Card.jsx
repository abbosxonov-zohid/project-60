import React, { useEffect, useState } from "react";

export default function Card({ title, level }) {
  return (
    <>
      <div className="card text-border m-3 p-2 bg-info">
        <h2>Card</h2>
        <h3 className="text-success">{title}</h3>
        <p>
          Daraja: <b>{level}</b>
        </p>
      </div>
    </>
  );
}
