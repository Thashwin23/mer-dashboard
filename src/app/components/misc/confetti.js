'use client';

import { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';

export default function ConfettiTrigger() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const myConfetti = confetti.create(canvasRef.current, { resize: true });

    myConfetti({
      particleCount: 250,
      spread: 180,
      origin: { x: 0.5, y: 0.5 },
    });
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1999999900, // <-- control the stacking order here
      }}
    />
  );
}