import { useMemoryGame } from "../hooks/useMemoryGame";
import Card from "./Card";

export default function MemoryGame() {
  const { cards, moves, seconds, gameWon, flipCard, restart } = useMemoryGame();

  return (
    <div>
      <h1>Memory</h1>
      <p>Moves: {moves} | Time: {seconds}s</p>
      <button onClick={restart}>Restart</button>

      <div className="grid">
        {cards.map((c) => (
          <Card key={c.id} card={c} onClick={flipCard} />
        ))}
      </div>

      {gameWon && <p>🎉 You win!</p>}
    </div>
  );
}
