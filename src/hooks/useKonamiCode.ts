import { useEffect } from 'react';

const SEQUENCE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];

/**
 * Detects the Konami code key sequence and fires a callback.
 * Case-insensitive for B/A.
 */
export function useKonamiCode(onUnlock: () => void) {
  useEffect(() => {
    let position = 0;

    const handleKeyDown = (event: KeyboardEvent) => {
      const expected = SEQUENCE[position];
      const pressed = event.key.length === 1 ? event.key.toLowerCase() : event.key;

      if (pressed === expected) {
        position += 1;
        if (position === SEQUENCE.length) {
          position = 0;
          onUnlock();
        }
      } else {
        // Reset but still allow the first key to re-match
        position = pressed === SEQUENCE[0] ? 1 : 0;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onUnlock]);
}
