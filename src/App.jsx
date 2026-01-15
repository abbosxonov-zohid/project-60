import { useEffect, useState } from "react";
import Card from "./Card";
import { books } from "./data/book";
import "./App.css";
import App2 from "./App2";
import App3 from "./App3";
import Life from "./LifeCycle";

function Box() {
  useEffect(() => {
    console.log("Box ochildi");
  }, []);
  return (
    <div
      style={{
        padding: "20px",
        background: "cyan",
        margin: "20px",
        borderRadius: "10px",
        color: "black",
        fontWeight: "600",
      }}
    >
      BOX
    </div>
  );
}

function App() {
  const [count, setCount] = useState(0);
  const [show, setShow] = useState(false);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [capital, setCapital] = useState("Tashkent");
  const [name, setName] = useState("");
  const [inputName, setInputName] = useState("")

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

  function addToCart(book) {
    const exists = cart.find((item) => item.id === book.id);

    if (exists) {
      const confirmBuy = window.confirm(
        "Bu kitob savatda bor. Yana olishni xohlaysizmi?"
      );
      if (!confirmBuy) return;
    }
    setCart([...cart, book]);
  }

  function clearCart() {
    setCart([]);
  }

  const filterBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    console.log("render");

    return () => console.log("unmounting");
  }, [capital]);

  function showName() {
    setName(inputName)
  }

  return (
    <>
      <div className="container">
        <div>
          <App2/>
          <App3/>
          <Life/>
        </div>
        <div
          style={{
            width: "300px",
            height: "300px",
            borderRadius: "20px",
            border: "5px solid cyan", 
            margin: "0 auto",
            marginBlock: "20px",
            padding: "20px"
          }}
        >
          <h1>Ismingni yoz:</h1>

          <input type="text" value={inputName} onChange={(e) => setInputName(e.target.value)} />

          <br /><br />
          <button onClick={showName}>Ko'rsat</button>
          <h2>Salom: {name}</h2>
        </div>
        <div style={{ padding: "20px" }}>
          <h1>📚 Kitob Do'koni</h1>

          <input
            type="text"
            placeholder="Kitob qidirish..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ padding: "10px", marginBlock: "20px", width: "250px" }}
          />

          <div className="books-item" style={{ display: "flex", gap: "20px" }}>
            {filterBooks.map((book) => (
              <div
                className="card"
                key={book.id}
                style={{
                  border: "1px solid #ccc",
                  padding: "10px",
                }}
              >
                <img src={book.image} alt={book.title} />
                <h3>{book.title}</h3>
                <p>✍️ {book.author}</p>
                <p>💰 {book.price} so'm</p>

                <button onClick={() => addToCart(book)}>Sotib olish</button>
              </div>
            ))}
          </div>
          <div className="cart">
            <h2>🛒 Savat</h2>

            {cart.length === 0 && <p>Savat bo'sh</p>}

            {cart.map((item, index) => (
              <p key={index}>
                {item.title} — {item.price} so'm
              </p>
            ))}

            {cart.length > 0 && (
              <button onClick={clearCart}>Savatni tozalash</button>
            )}
          </div>
        </div>
        <div
          style={{
            textAlign: "center",
            border: "5px solid green",
            padding: "50px",
          }}
        >
          <button onClick={() => setShow(!show)}>{show ? "Yop" : "Och"}</button>
          {show && <Box />}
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

export default App;
