import type { SVGProps } from 'react'

export interface KeyboardMusicIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Playing: three piano keys are pressed one after another up the keyboard, then all three together as a chord that
// is held and leans the whole keyboard down. A pressed key fills solid.
const css = `
.la-keyboard-music .la-keyboard-music__fx-one { opacity: 0; }
.la-keyboard-music .la-keyboard-music__fx-two { opacity: 0; }
.la-keyboard-music .la-keyboard-music__fx-three { opacity: 0; }
.la-keyboard-music:hover .la-keyboard-music__fx-one, .la-keyboard-music.la-on .la-keyboard-music__fx-one { animation: la-keyboard-music-one 1.15s both; }
.la-keyboard-music:hover .la-keyboard-music__fx-two, .la-keyboard-music.la-on .la-keyboard-music__fx-two { animation: la-keyboard-music-two 1.15s both; }
.la-keyboard-music:hover .la-keyboard-music__fx-three, .la-keyboard-music.la-on .la-keyboard-music__fx-three { animation: la-keyboard-music-three 1.15s both; }
.la-keyboard-music:hover .la-keyboard-music__board, .la-keyboard-music.la-on .la-keyboard-music__board { animation: la-keyboard-music-chord 1.15s both; }
@keyframes la-keyboard-music-one {
  0%, 4% { opacity: 0; animation-timing-function: steps(1, end); }
  4.01%, 17% { opacity: 1; animation-timing-function: steps(1, end); }
  17.01%, 48% { opacity: 0; animation-timing-function: steps(1, end); }
  48.01%, 74% { opacity: 1; animation-timing-function: steps(1, end); }
  74.01%, 100% { opacity: 0; }
}
@keyframes la-keyboard-music-two {
  0%, 17% { opacity: 0; animation-timing-function: steps(1, end); }
  17.01%, 30% { opacity: 1; animation-timing-function: steps(1, end); }
  30.01%, 48% { opacity: 0; animation-timing-function: steps(1, end); }
  48.01%, 74% { opacity: 1; animation-timing-function: steps(1, end); }
  74.01%, 100% { opacity: 0; }
}
@keyframes la-keyboard-music-three {
  0%, 30% { opacity: 0; animation-timing-function: steps(1, end); }
  30.01%, 43% { opacity: 1; animation-timing-function: steps(1, end); }
  43.01%, 48% { opacity: 0; animation-timing-function: steps(1, end); }
  48.01%, 74% { opacity: 1; animation-timing-function: steps(1, end); }
  74.01%, 100% { opacity: 0; }
}
@keyframes la-keyboard-music-chord {
  0%, 48% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53%, 72% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-keyboard-music .la-keyboard-music__fx-one, .la-keyboard-music .la-keyboard-music__fx-two, .la-keyboard-music .la-keyboard-music__fx-three, .la-keyboard-music .la-keyboard-music__board { animation: none !important; } }
`

export function KeyboardMusicIcon({ size = 24, animate, className, ...props }: KeyboardMusicIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`la-keyboard-music${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-keyboard-music__board">
        <path className="la-keyboard-music__fx-one" d="M2 12h4v8H4a2 2 0 0 1-2-2z" fill="currentColor" stroke="none" />
        <path className="la-keyboard-music__fx-two" d="M10 12h4v8h-4z" fill="currentColor" stroke="none" />
        <path className="la-keyboard-music__fx-three" d="M18 12h4v6a2 2 0 0 1-2 2h-2z" fill="currentColor" stroke="none" />
        <path d="M6 8h4" />
        <path d="M14 8h.01" />
        <path d="M18 8h.01" />
        <path d="M2 12h20" />
        <path d="M6 12v4" />
        <path d="M10 12v4" />
        <path d="M14 12v4" />
        <path d="M18 12v4" />
        <rect width="20" height="16" x="2" y="4" rx="2" />
      </g>
    </svg>
  )
}

export default KeyboardMusicIcon
