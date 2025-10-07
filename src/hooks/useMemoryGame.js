import { useState, useEffect, useRef } from "react";
import { createDeck } from "../utils/deck";

export function useMemoryGame() {
  // -------------------- STATE --------------------
  // The array of cards (objects with id, value, flipped?, matched?).
  // `createDeck()` generates a shuffled deck when the hook first runs.
  const [cards, setCards] = useState(() => createDeck());

  // Keeps track of currently flipped (but not yet matched) card IDs.
  const [flipped, setFlipped] = useState([]);

  // Total number of moves (a "move" is when two cards are flipped).
  const [moves, setMoves] = useState(0);

  // Boolean: true when all pairs have been matched.
  const [gameWon, setGameWon] = useState(false);

  // Timer state
  const [seconds, setSeconds] = useState(0);  // total elapsed time
  const [running, setRunning] = useState(false); // is the timer active?
  const timerRef = useRef(null); // store interval ID (doesn’t re-render component when it changes)

  // -------------------- TIMER LOGIC --------------------
  useEffect(() => {
    // Start a timer if the game is "running"
    if (running) {
      timerRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);
    }

    // Cleanup: clear interval whenever `running` changes
    // or when component unmounts.
    return () => clearInterval(timerRef.current);
  }, [running]);

  // -------------------- MATCH LOGIC --------------------
  useEffect(() => {
    // Only check if 2 cards are flipped
    if (flipped.length < 2) return;

    const [firstId, secondId] = flipped;
    const first = cards.find((c) => c.id === firstId);
    const second = cards.find((c) => c.id === secondId);

    // Safety check: if something went wrong finding cards
    if (!first || !second) return;

    if (first.value === second.value) {
      // ✅ Match case: mark both cards as matched
      setCards((prev) =>
        prev.map((c) =>
          c.id === firstId || c.id === secondId ? { ...c, matched: true } : c
        )
      );
      setFlipped([]);        // reset flipped state
      setMoves((m) => m + 1); // increment move counter
    } else {
      // ❌ Not a match: flip cards back after short delay
      setTimeout(() => {
        setCards((prev) =>
          prev.map((c) =>
            c.id === firstId || c.id === secondId ? { ...c, flipped: false } : c
          )
        );
        setFlipped([]);        // reset flipped state
        setMoves((m) => m + 1); // increment move counter
      }, 800); // delay so player can see both cards
    }
  }, [flipped, cards]);

  // -------------------- WIN CHECK --------------------
  useEffect(() => {
    // Check if all cards are matched → game is won
    if (cards.length > 0 && cards.every((c) => c.matched)) {
      setGameWon(true);
      setRunning(false); // stop timer
    }
  }, [cards]);

  // -------------------- ACTIONS --------------------
  const flipCard = (id) => {
    // Start the timer when the first card is flipped
    if (!running) setRunning(true);

    // Prevent flipping a third card while two are already up
    if (flipped.length === 2) return;

    // Flip the chosen card
    setCards((prev) =>
      prev.map((c) => (c.id === id ? { ...c, flipped: true } : c))
    );

    // Add card id to flipped state
    setFlipped((prev) => [...prev, id]);
  };

  const restart = () => {
    // Reset deck and all game states
    setCards(createDeck());
    setFlipped([]);
    setMoves(0);
    setGameWon(false);
    setSeconds(0);
    setRunning(false);
  };

  // -------------------- RETURN --------------------
  // Expose the state and actions that the UI needs
  return { cards, moves, seconds, gameWon, flipCard, restart };
}
