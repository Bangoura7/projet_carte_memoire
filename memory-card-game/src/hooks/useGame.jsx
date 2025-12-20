import { useState, useEffect, useCallback } from 'react';
import { shuffleCards, isMatch } from '../utils/gameLogic';

export const useGame = (initialCards) => {
  const [gameState, setGameState] = useState({
    cards: [],
    flipped: [],
    matched: [],
    score: 0,
    bestScore: localStorage.getItem('bestScore') || 0,
    moves: 0,
    isGameWon: false
  });

  // Initialiser le jeu au montage avec les cartes mélangées
  useEffect(() => {
    if (initialCards.length > 0) {
      const shuffled = shuffleCards(initialCards);
      setGameState(prev => ({
        ...prev,
        cards: shuffled
      }));
    }
  }, [initialCards]);

  // Vérifier si deux cartes retournées correspondent
  useEffect(() => {
    if (gameState.flipped.length === 2) {
      const [first, second] = gameState.flipped;
      
      if (isMatch(gameState.cards[first], gameState.cards[second])) {
        // Les cartes correspondent
        setGameState(prev => ({
          ...prev,
          matched: [...prev.matched, first, second],
          flipped: [],
          score: prev.score + 10,
          moves: prev.moves + 1
        }));
      } else {
        // Les cartes ne correspondent pas - retourner les cartes après 1 seconde
        setTimeout(() => {
          setGameState(prev => ({
            ...prev,
            flipped: [],
            moves: prev.moves + 1
          }));
        }, 1000);
      }
    }
  }, [gameState.flipped, gameState.cards]);

  // Vérifier si le jeu est gagné
  useEffect(() => {
    if (gameState.matched.length === gameState.cards.length && gameState.cards.length > 0) {
      setGameState(prev => {
        const newBestScore = Math.max(prev.score, parseInt(prev.bestScore));
        localStorage.setItem('bestScore', newBestScore);
        return {
          ...prev,
          isGameWon: true,
          bestScore: newBestScore
        };
      });
    }
  }, [gameState.matched, gameState.cards]);

  // Cliquer sur une carte
  const handleCardClick = useCallback((index) => {
    setGameState(prev => {
      // Vérifier si on peut cliquer sur la carte
      if (
        prev.flipped.includes(index) ||
        prev.matched.includes(index) ||
        prev.flipped.length >= 2 ||
        prev.isGameWon
      ) {
        return prev;
      }

      return {
        ...prev,
        flipped: [...prev.flipped, index]
      };
    });
  }, []);

  // Réinitialiser le jeu avec nouvelles cartes mélangées
  const restartGame = useCallback(() => {
    if (initialCards.length > 0) {
      const shuffled = shuffleCards(initialCards);
      setGameState(prev => ({
        ...prev,
        cards: shuffled,
        flipped: [],
        matched: [],
        score: 0,
        moves: 0,
        isGameWon: false
      }));
    }
  }, [initialCards]);

  return {
    ...gameState,
    handleCardClick,
    restartGame
  };
};
