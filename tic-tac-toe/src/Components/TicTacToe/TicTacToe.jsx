import React, { useState } from "react";
import "./TicTacToe.css";
import circle_icon from "../Assets/circle.png";
import cross_icon from "../Assets/cross.png";

const TicTacToe = () => {
  const [data, setData] = useState(["", "", "", "", "", "", "", "", ""]);
  const [count, setCount] = useState(0);
  const [lock, setLock] = useState(false);
  const [winner, setWinner] = useState("");

  const toggle = (num) => {
    if (lock || data[num] !== "") return;

    const newData = [...data];
    newData[num] = count % 2 === 0 ? "X" : "O";
    setData(newData);
    setCount(count + 1);

    checkWin(newData);
  };

  const checkWin = (newData) => {
    const wins = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let [a, b, c] of wins) {
      if (newData[a] && newData[a] === newData[b] && newData[b] === newData[c]) {
        won(newData[a]);
        return;
      }
    }

    // Draw check
    if (!newData.includes("") && !winner) {
      setWinner("Draw");
      setLock(true);
    }
  };

  const won = (player) => {
    setWinner(player === "X" ? "Player X Wins!" : "Player O Wins!");
    setLock(true);
  };

  const resetGame = () => {
    setData(["", "", "", "", "", "", "", "", ""]);
    setCount(0);
    setLock(false);
    setWinner("");
  };

  return (
    <div className="container">
      <h1 className="title">
        Tic Tac Toe In <span>React</span>
      </h1>

      {winner && <h2 className="winner-text">{winner}</h2>}

      <div className="board">
        <div className="row1">
          <div className="box" onClick={() => toggle(0)}>
            {data[0] === "X" && <img src={cross_icon} alt="X" />}
            {data[0] === "O" && <img src={circle_icon} alt="O" />}
          </div>
          <div className="box" onClick={() => toggle(1)}>
            {data[1] === "X" && <img src={cross_icon} alt="X" />}
            {data[1] === "O" && <img src={circle_icon} alt="O" />}
          </div>
          <div className="box" onClick={() => toggle(2)}>
            {data[2] === "X" && <img src={cross_icon} alt="X" />}
            {data[2] === "O" && <img src={circle_icon} alt="O" />}
          </div>
        </div>

        <div className="row2">
          <div className="box" onClick={() => toggle(3)}>
            {data[3] === "X" && <img src={cross_icon} alt="X" />}
            {data[3] === "O" && <img src={circle_icon} alt="O" />}
          </div>
          <div className="box" onClick={() => toggle(4)}>
            {data[4] === "X" && <img src={cross_icon} alt="X" />}
            {data[4] === "O" && <img src={circle_icon} alt="O" />}
          </div>
          <div className="box" onClick={() => toggle(5)}>
            {data[5] === "X" && <img src={cross_icon} alt="X" />}
            {data[5] === "O" && <img src={circle_icon} alt="O" />}
          </div>
        </div>

        <div className="row3">
          <div className="box" onClick={() => toggle(6)}>
            {data[6] === "X" && <img src={cross_icon} alt="X" />}
            {data[6] === "O" && <img src={circle_icon} alt="O" />}
          </div>
          <div className="box" onClick={() => toggle(7)}>
            {data[7] === "X" && <img src={cross_icon} alt="X" />}
            {data[7] === "O" && <img src={circle_icon} alt="O" />}
          </div>
          <div className="box" onClick={() => toggle(8)}>
            {data[8] === "X" && <img src={cross_icon} alt="X" />}
            {data[8] === "O" && <img src={circle_icon} alt="O" />}
          </div>
        </div>
      </div>

      <button className="reset" onClick={resetGame}>
        Reset
      </button>
    </div>
  );
};

export default TicTacToe;




