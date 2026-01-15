import { useState } from "react";

function App3() {
  const [inputName, setInputName] = useState("");
  const [inputAge, setInputAge] = useState("");

  const [user, setUser] = useState({
    name: "",
    age: "",
  });

  function showUser() {
    setUser({
      name: inputName,
      age: inputAge,
    });
  }

  return (
    <div
      style={{
        padding: "20px",
        marginBlock: "50px",
        border: "3px solid blue",
        borderRadius: "10px",
      }}
    >
      <h1>User info</h1>
      <input
        type="text"
        placeholder="Ism"
        value={inputName}
        onChange={(e) => setInputName(e.target.value)}
      />
      <br />
      <br />
      <input
        type="number"
        placeholder="Yosh"
        value={inputAge}
        onChange={(e) => setInputAge(e.target.value)}
      />
      <br />
      <br />
      <button onClick={showUser}>Ko'rish</button>

      <h2>
        {user.name} : {user.age}
      </h2>
    </div>
  );
}

export default App3;
