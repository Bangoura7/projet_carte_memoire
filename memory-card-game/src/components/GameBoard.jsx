import { Card } from './Card';
import './GameBoard.css';

export function GameBoard({ cards, flipped, matched, onCardClick }) {
  return (
    <div className="game-board">
      {cards.map((card, index) => (
        <Card
          key={`${card.uniqueId}-${index}`}
          card={card}
          index={index}
          isFlipped={flipped.includes(index)}
          isMatched={matched.includes(index)}
          onClick={onCardClick}
        />
      ))}
    </div>
  );
}
