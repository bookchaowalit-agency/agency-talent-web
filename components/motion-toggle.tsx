'use client';

import { useState } from 'react';

// WCAG 2.2.2 (Pause, Stop, Hide): the hero scene, scorecard, marquee and road loop for more than five seconds,
// so people can stop them. Sets data-motion="paused" on the page root (.p); app/pathwise.css pauses every
// animation under it and shows the role list as plain wrapped text.
export function MotionToggle() {
  const [paused, setPaused] = useState(false);
  return (
    <button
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
