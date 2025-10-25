import './App.css';
import { useState } from 'react';

function App() {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [xIsNext, setXIsNext] = useState(true)
  const [winner, setWinner] = useState(null)

  const handleClick = (index) => {
    if (board[index] || winner) return;

    const newBoard = [...board]
    newBoard[index] = xIsNext ? 'X' : 'O'
    setBoard(newBoard)

    const win = calculateWinner(newBoard)
    if (win) setWinner(win)
    else setXIsNext(!xIsNext)
  }

  const calculateWinner = (squares) => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6]
    ]

    for (let [a, b, c] of lines) {
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
        return squares[a]
    }
    return null
  }

  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setXIsNext(true)
    setWinner(null)
  }

  return (
    <div className='game-container'>
      <h1>Tic Tac Toe</h1>
      <div className='board'>
        {board.map((cell, index) => (
          <button key={index} className='square' onClick={() => handleClick(index) }>{cell}</button>
        ))}

      </div>
      <h2>
        {winner ? `Winner: ${winner}` : board.every(Boolean) ? "Its a Draw" : `Next Player: ${xIsNext ? "X" : "O"}`}
      </h2>
      <button className='reset' onClick={resetGame}>Reset Game</button>
    </div>
  );
}

export default App;
