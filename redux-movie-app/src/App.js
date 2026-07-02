import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset } from "./actions";

function App() {
  const counter = useSelector((state) => state.counter);
  const isLogged = useSelector((state) => state.isLogged);
  const dispatch = useDispatch();
  return (
    <div
      className="App"
      style={{
        textAlign: "center",
        marginTop: "100px",
        fontFamily: "Arial",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginTop: "100px",
          fontFamily: "Arial",
        }}
      >
        Redux Counter
      </h1>
      <h2>{counter}</h2>
      <button
        onClick={() => dispatch(increment(9))}
        style={{
          padding: "10px 20px",
          margin: "10px",
          backgroundColor: "pink",
          color: "black",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        +
      </button>
      <button
        onClick={() => dispatch(decrement())}
        style={{
          padding: "10px 20px",
          margin: "10px",
          backgroundColor: "pink",
          color: "black",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        -
      </button>
      <button onClick={() => dispatch(reset())}>Reset</button>
      {isLogged ? <h3>Valuable Information </h3> : ""}
    </div>
  );
}

export default App;
