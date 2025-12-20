// Mélanger les cartes
export const shuffleCards = (cards) => {
  const shuffled = [...cards];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

// Vérifier si deux cartes correspondent
export const isMatch = (card1, card2) => {
  return card1.pairId === card2.pairId;
};

// Réinitialiser le jeu
export const resetGame = (initialCards) => {
  return {
    cards: shuffleCards(initialCards),
    flipped: [],
    matched: [],
    score: 0,
    moves: 0
  };
};
