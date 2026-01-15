import { useState } from "react";

function App2() {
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
        border: "4px solid green",
        marginBlock: "50px",
        borderRadius: "10px",
      }}
    >
      <h1>User Info</h1>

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

      <button onClick={showUser}>Ko'rsat</button>

      <h2>
        {user.name} : {user.age}
      </h2>
    </div>
  );
}

export default App2;
