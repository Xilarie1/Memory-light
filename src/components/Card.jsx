import "../styles/MemoryGame.css";

export default function Card({ card, onClick }) {
  return (
    <div
      className={`card ${card.flipped || card.matched ? "flipped" : ""}`}
      onClick={() => !card.flipped && !card.matched && onClick(card.id)}
    >
      <div className="card-inner">
        <div className="card-front">❓</div>
        <div className="card-back">{card.value}</div>
      </div>
    </div>
  );
}
