import './Card.css';

export function Card({ card, isFlipped, isMatched, onClick, index }) {
  return (
    <div
      className={`card ${isFlipped ? 'flipped' : ''} ${isMatched ? 'matched' : ''}`}
      onClick={() => onClick(index)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick(index)}
    >
      <div className="card-inner">
        <div className="card-front">
          <span className="question-mark">?</span>
        </div>
        <div className="card-back">
          {card.image && (
            <>
              <img src={card.image} alt={card.name} loading="lazy" />
              <div className="card-name">{card.name.charAt(0).toUpperCase() + card.name.slice(1)}</div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
