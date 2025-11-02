import { useState } from "react";

function App() {
  const [boxes, setBoxes] = useState<string[]>(Array(9).fill(""));
  const [player, setPlayer] = useState<string>("X");

  const checkWinner = (boxes: string[]) => {
    const winningCombinations = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (const combination of winningCombinations) {
      const [a, b, c] = combination;
      if (boxes[a] && boxes[a] === boxes[b] && boxes[b] === boxes[c]) {
        return boxes[a];
      }
    }
    return null;
  };

  const handleClick = (index: number) => {
    if (boxes[index] !== "") return;
    if (checkWinner(boxes)) {
      alert(`${checkWinner(boxes)} wins!`);
      return;
    }
    const newBoxes = [...boxes];
    newBoxes[index] = player === "X" ? "X" : "O";
    setBoxes(newBoxes);
    setPlayer(player === "X" ? "O" : "X");
  };

  return (
    <div className="w-full h-full flex flex-row justify-center items-center text-center ">
      <div>
        <button
          className="w-[80px] h-[80px] bg-red-500 border-2 flex justify-center items-center cursor-pointer outline-none"
          onClick={() => handleClick(0)}
        >
          {boxes[0]}
        </button>
        <button
          className="w-[80px] h-[80px] bg-red-500 border-2 flex justify-center items-center cursor-pointer outline-none"
          onClick={() => handleClick(1)}
        >
          {boxes[1]}
        </button>
        <button
          className="w-[80px] h-[80px] bg-red-500 border-2 flex justify-center items-center cursor-pointer outline-none"
          onClick={() => handleClick(2)}
        >
          {boxes[2]}
        </button>
      </div>
      <div>
        <button
          className="w-[80px] h-[80px] bg-red-500 border-2 flex justify-center items-center cursor-pointer outline-none"
          onClick={() => handleClick(3)}
        >
          {boxes[3]}
        </button>
        <button
          className="w-[80px] h-[80px] bg-red-500 border-2 flex justify-center items-center cursor-pointer outline-none"
          onClick={() => handleClick(4)}
        >
          {boxes[4]}
        </button>
        <button
          className="w-[80px] h-[80px] bg-red-500 border-2 flex justify-center items-center cursor-pointer outline-none"
          onClick={() => handleClick(5)}
        >
          {boxes[5]}
        </button>
      </div>
      <div>
        <button
          className="w-[80px] h-[80px] bg-red-500 border-2 flex justify-center items-center cursor-pointer outline-none"
          onClick={() => handleClick(6)}
        >
          {boxes[6]}
        </button>
        <button
          className="w-[80px] h-[80px] bg-red-500 border-2 flex justify-center items-center cursor-pointer outline-none"
          onClick={() => handleClick(7)}
        >
          {boxes[7]}
        </button>
        <button
          className="w-[80px] h-[80px] bg-red-500 border-2 flex justify-center items-center cursor-pointer outline-none"
          onClick={() => handleClick(8)}
        >
          {boxes[8]}
        </button>
      </div>
    </div>
  );
}

export default App;
