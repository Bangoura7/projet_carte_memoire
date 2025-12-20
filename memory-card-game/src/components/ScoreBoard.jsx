import './ScoreBoard.css';

export function ScoreBoard({ score, bestScore, moves, isGameWon, onRestart }) {
  return (
    <div className="score-board">
      <div className="header">
        <h1>🎮 Memory Card Game</h1>
      </div>
      
      <div className="stats">
        <div className="stat">
          <span className="label">Score Actuel</span>
          <span className="value">{score}</span>
        </div>
        <div className="stat">
          <span className="label">Meilleur Score</span>
          <span className="value">{bestScore}</span>
        </div>
        <div className="stat">
          <span className="label">Mouvements</span>
          <span className="value">{moves}</span>
        </div>
      </div>

      {isGameWon && (
        <div className="victory-message">
          <h2>🎉 Félicitations!</h2>
          <p>Tu as gagné avec un score de {score} points!</p>
        </div>
      )}

      <button className="restart-btn" onClick={onRestart}>
        🔄 Recommencer
      </button>
    </div>
  );
}
