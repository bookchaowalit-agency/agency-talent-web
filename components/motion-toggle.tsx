'use client';

import { useEffect, useRef, useState } from 'react';

// WCAG 2.2.2 (Pause, Stop, Hide): the hero scene, scorecard, marquee and road loop for more than five seconds,
// so people can stop them. Sets data-motion="paused" on the page root (.p); app/pathwise.css pauses every
// animation under it and shows the role list as plain wrapped text.
export function MotionToggle() {
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);
  // Looping motion starts only once this control works (CSS keeps it paused until data-motion-ready is set).
  useEffect(() => {
    ref.current?.closest('.p')?.setAttribute('data-motion-ready', '1');
  }, []);
  return (
    <button
      ref={ref}
      type="button"
      className="pw-motion"
      aria-pressed={paused}
      onClick={(event) => {
        const next = !paused;
        const root = event.currentTarget.closest('.p');
        if (next) root?.setAttribute('data-motion', 'paused');
        else root?.removeAttribute('data-motion');
        setPaused(next);
      }}
    >
      <span aria-hidden="true">{paused ? '▶' : '❚❚'}</span>
      {paused ? 'เล่นภาพเคลื่อนไหว' : 'หยุดภาพเคลื่อนไหว'}
    </button>
  );
}
