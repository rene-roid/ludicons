import type { SVGProps } from 'react'

export interface LetterPPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// P is for pop: its bowl is blown up like a balloon, one puff, two puffs, three, bigger and bigger until it bursts
// with a bang and only the stem is left standing; then a new little bowl comes out of the stem.
const css = `
.la-letter-p-playful .la-letter-p-playful__fx-bowl { opacity: 0; }
.la-letter-p-playful .la-letter-p-playful__fx-glint { opacity: 0; }
.la-letter-p-playful .la-letter-p-playful__fx-stem { opacity: 0; }
.la-letter-p-playful .la-letter-p-playful__fx-new { opacity: 0; }
.la-letter-p-playful .la-letter-p-playful__fx-bang { opacity: 0; transform-box: view-box; transform-origin: 14px 9.8px; }
.la-letter-p-playful:hover .la-letter-p-playful__letter, .la-letter-p-playful.la-on .la-letter-p-playful__letter { animation: la-letter-p-playful-letter 1.25s both; }
.la-letter-p-playful:hover .la-letter-p-playful__fx-bowl, .la-letter-p-playful.la-on .la-letter-p-playful__fx-bowl { animation: la-letter-p-playful-blow 1.25s both; }
.la-letter-p-playful:hover .la-letter-p-playful__fx-glint, .la-letter-p-playful.la-on .la-letter-p-playful__fx-glint { animation: la-letter-p-playful-shine 1.25s both; }
.la-letter-p-playful:hover .la-letter-p-playful__fx-stem, .la-letter-p-playful.la-on .la-letter-p-playful__fx-stem { animation: la-letter-p-playful-stem 1.25s both, la-letter-p-playful-jolt 1.25s both; }
.la-letter-p-playful:hover .la-letter-p-playful__fx-new, .la-letter-p-playful.la-on .la-letter-p-playful__fx-new { animation: la-letter-p-playful-new-show 1.25s both, la-letter-p-playful-grow 1.25s both; }
.la-letter-p-playful:hover .la-letter-p-playful__fx-bang, .la-letter-p-playful.la-on .la-letter-p-playful__fx-bang { animation: la-letter-p-playful-bang 1.25s both; }
@keyframes la-letter-p-playful-letter {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.6% { opacity: 0; animation-timing-function: steps(1, end); }
  94.4%, 100% { opacity: 1; }
}
@keyframes la-letter-p-playful-blow {
  0% { opacity: 0; d: path("M6 12C9 12 11 12 14 12C16.2 12 18 10.2 18 8C18 5.8 16.2 4 14 4C11 4 9 4 7 4C6.45 4 6 4.45 6 5"); animation-timing-function: steps(1, end); }
  1.6% { opacity: 1; d: path("M6 12C9 12 11 12 14 12C16.2 12 18 10.2 18 8C18 5.8 16.2 4 14 4C11 4 9 4 7 4C6.45 4 6 4.45 6 5"); animation-timing-function: linear; }
  4.8% { opacity: 1; d: path("M6 12C9 12 11 12 14 12C16.2 12 18 10.2 18 8C18 5.8 16.2 4 14 4C11 4 9 4 7 4C6.45 4 6 4.45 6 5"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16% { opacity: 1; d: path("M6 12C8.06 13.19 10.57 14.16 14 14.16C17.1 14.16 19.58 11.68 19.58 8.61C19.58 5.55 17.1 3.14 14 3.14C10.78 3.14 8.5 3.78 6.82 4.79C6.36 5.08 6 5.73 6 6.44"); animation-timing-function: linear; }
  20% { opacity: 1; d: path("M6 12C8.17 13.06 10.62 13.92 14 13.92C17 13.92 19.41 11.51 19.41 8.54C19.41 5.58 17 3.23 14 3.23C10.81 3.23 8.55 3.81 6.84 4.7C6.37 4.96 6 5.59 6 6.28"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.2% { opacity: 1; d: path("M6 12C7.18 14.31 10.16 16.2 14 16.2C17.95 16.2 21.08 13.07 21.08 9.19C21.08 5.31 17.95 2.32 14 2.32C10.58 2.32 8.02 3.58 6.65 5.54C6.28 6.1 6 6.94 6 7.8"); animation-timing-function: linear; }
  35.2% { opacity: 1; d: path("M6 12C7.28 14.18 10.21 15.96 14 15.96C17.85 15.96 20.9 12.91 20.9 9.12C20.9 5.34 17.85 2.42 14 2.42C10.6 2.42 8.08 3.6 6.67 5.45C6.29 5.98 6 6.79 6 7.64"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.4% { opacity: 1; d: path("M6 12C6.4 15.3 9.8 18 14 18C18.7 18 22.4 14.3 22.4 9.7C22.4 5.1 18.7 1.6 14 1.6C10.4 1.6 7.6 3.4 6.5 6.2C6.2 7 6 8 6 9"); animation-timing-function: linear; }
  51.2% { opacity: 1; d: path("M6 12C6.4 15.3 9.8 18 14 18C18.7 18 22.4 14.3 22.4 9.7C22.4 5.1 18.7 1.6 14 1.6C10.4 1.6 7.6 3.4 6.5 6.2C6.2 7 6 8 6 9"); animation-timing-function: steps(1, end); }
  51.28%, 100% { opacity: 0; d: path("M6 12C9 12 11 12 14 12C16.2 12 18 10.2 18 8C18 5.8 16.2 4 14 4C11 4 9 4 7 4C6.45 4 6 4.45 6 5"); }
}
@keyframes la-letter-p-playful-shine {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  24% { opacity: 1; animation-timing-function: steps(1, end); }
  51.2%, 100% { opacity: 0; }
}
@keyframes la-letter-p-playful-stem {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.6% { opacity: 1; animation-timing-function: steps(1, end); }
  94.4%, 100% { opacity: 0; }
}
@keyframes la-letter-p-playful-new-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  70.4% { opacity: 1; animation-timing-function: steps(1, end); }
  94.4%, 100% { opacity: 0; }
}
@keyframes la-letter-p-playful-grow {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: linear; }
  70.4% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-letter-p-playful-bang {
  0% { opacity: 0; transform: scale(0.55); animation-timing-function: steps(1, end); }
  51.28% { opacity: 1; transform: scale(0.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62.4% { opacity: 1; transform: none; animation-timing-function: linear; }
  66.4% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  66.48%, 100% { opacity: 0; transform: none; }
}
@keyframes la-letter-p-playful-jolt {
  0% { transform: none; animation-timing-function: linear; }
  51.2% { transform: none; animation-timing-function: steps(1, end); }
  51.28% { transform: translate(-1.6px, 0px); animation-timing-function: linear; }
  56% { transform: translate(-1.6px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.8%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-p-playful .la-letter-p-playful__letter, .la-letter-p-playful .la-letter-p-playful__fx-bowl, .la-letter-p-playful .la-letter-p-playful__fx-glint, .la-letter-p-playful .la-letter-p-playful__fx-stem, .la-letter-p-playful .la-letter-p-playful__fx-new, .la-letter-p-playful .la-letter-p-playful__fx-bang { animation: none !important; } }
`

export function LetterPPlayfulIcon({ size = 24, animate, className, ...props }: LetterPPlayfulIconProps) {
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
      className={`la-letter-p-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-p-playful__letter" d="M6 12h8a4 4 0 0 0 0-8H7a1 1 0 0 0-1 1v15" />
      <path className="la-letter-p-playful__fx-stem" d="M6 20V5" />
      <path className="la-letter-p-playful__fx-bowl" d="M6 12C9 12 11 12 14 12C16.2 12 18 10.2 18 8C18 5.8 16.2 4 14 4C11 4 9 4 7 4C6.45 4 6 4.45 6 5" />
      <path className="la-letter-p-playful__fx-glint" strokeWidth={1.6} d="M15.5 5.2c1.5.3 2.6 1.3 3 2.7" />
      <path className="la-letter-p-playful__fx-new" pathLength={1} d="M6 12h8a4 4 0 0 0 0-8H7a1 1 0 0 0-1 1" />
      <path className="la-letter-p-playful__fx-bang" d="M18.8 11.64L21.76 12.78M15.99 14.23L17.21 17.01M12.01 14.23L10.79 17.01M12.01 5.37L10.79 2.59M15.99 5.37L17.21 2.59M18.8 7.96L21.76 6.82" />
    </svg>
  )
}

export default LetterPPlayfulIcon
