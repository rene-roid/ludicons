import type { SVGProps } from 'react'

export interface LetterPPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// P is for pop: its bowl is blown up like a balloon, one puff, two puffs, three, bigger and bigger until it bursts
// with a bang and only the stem is left standing; then a new little bowl comes out of the stem.
const css = `
.la-letter-p-playful .la-letter-p-playful__fx-glint { opacity: 0; }
.la-letter-p-playful .la-letter-p-playful__fx-stem { opacity: 0; }
.la-letter-p-playful .la-letter-p-playful__fx-new { opacity: 0; }
.la-letter-p-playful .la-letter-p-playful__fx-bang { opacity: 0; transform-box: view-box; transform-origin: 14px 9.8px; }
.la-letter-p-playful .la-letter-p-playful__fx-bowl0, .la-letter-p-playful .la-letter-p-playful__fx-bowl1, .la-letter-p-playful .la-letter-p-playful__fx-bowl2, .la-letter-p-playful .la-letter-p-playful__fx-bowl3, .la-letter-p-playful .la-letter-p-playful__fx-bowl4, .la-letter-p-playful .la-letter-p-playful__fx-bowl5, .la-letter-p-playful .la-letter-p-playful__fx-bowl6, .la-letter-p-playful .la-letter-p-playful__fx-bowl7, .la-letter-p-playful .la-letter-p-playful__fx-bowl8, .la-letter-p-playful .la-letter-p-playful__fx-bowl9, .la-letter-p-playful .la-letter-p-playful__fx-bowl10, .la-letter-p-playful .la-letter-p-playful__fx-bowl11 { opacity: 0; }
.la-letter-p-playful:hover .la-letter-p-playful__letter, .la-letter-p-playful.la-on .la-letter-p-playful__letter { animation: la-letter-p-playful-letter 1.25s both; }
.la-letter-p-playful:hover .la-letter-p-playful__fx-glint, .la-letter-p-playful.la-on .la-letter-p-playful__fx-glint { animation: la-letter-p-playful-shine 1.25s both; }
.la-letter-p-playful:hover .la-letter-p-playful__fx-stem, .la-letter-p-playful.la-on .la-letter-p-playful__fx-stem { animation: la-letter-p-playful-stem 1.25s both, la-letter-p-playful-jolt 1.25s both; }
.la-letter-p-playful:hover .la-letter-p-playful__fx-new, .la-letter-p-playful.la-on .la-letter-p-playful__fx-new { animation: la-letter-p-playful-new-show 1.25s both, la-letter-p-playful-grow 1.25s both; }
.la-letter-p-playful:hover .la-letter-p-playful__fx-bang, .la-letter-p-playful.la-on .la-letter-p-playful__fx-bang { animation: la-letter-p-playful-bang 1.25s both; }
.la-letter-p-playful:hover .la-letter-p-playful__fx-bowl0, .la-letter-p-playful.la-on .la-letter-p-playful__fx-bowl0 { animation: la-letter-p-playful-bowl0 1.25s steps(1, end) both; }
.la-letter-p-playful:hover .la-letter-p-playful__fx-bowl1, .la-letter-p-playful.la-on .la-letter-p-playful__fx-bowl1 { animation: la-letter-p-playful-bowl1 1.25s steps(1, end) both; }
.la-letter-p-playful:hover .la-letter-p-playful__fx-bowl2, .la-letter-p-playful.la-on .la-letter-p-playful__fx-bowl2 { animation: la-letter-p-playful-bowl2 1.25s steps(1, end) both; }
.la-letter-p-playful:hover .la-letter-p-playful__fx-bowl3, .la-letter-p-playful.la-on .la-letter-p-playful__fx-bowl3 { animation: la-letter-p-playful-bowl3 1.25s steps(1, end) both; }
.la-letter-p-playful:hover .la-letter-p-playful__fx-bowl4, .la-letter-p-playful.la-on .la-letter-p-playful__fx-bowl4 { animation: la-letter-p-playful-bowl4 1.25s steps(1, end) both; }
.la-letter-p-playful:hover .la-letter-p-playful__fx-bowl5, .la-letter-p-playful.la-on .la-letter-p-playful__fx-bowl5 { animation: la-letter-p-playful-bowl5 1.25s steps(1, end) both; }
.la-letter-p-playful:hover .la-letter-p-playful__fx-bowl6, .la-letter-p-playful.la-on .la-letter-p-playful__fx-bowl6 { animation: la-letter-p-playful-bowl6 1.25s steps(1, end) both; }
.la-letter-p-playful:hover .la-letter-p-playful__fx-bowl7, .la-letter-p-playful.la-on .la-letter-p-playful__fx-bowl7 { animation: la-letter-p-playful-bowl7 1.25s steps(1, end) both; }
.la-letter-p-playful:hover .la-letter-p-playful__fx-bowl8, .la-letter-p-playful.la-on .la-letter-p-playful__fx-bowl8 { animation: la-letter-p-playful-bowl8 1.25s steps(1, end) both; }
.la-letter-p-playful:hover .la-letter-p-playful__fx-bowl9, .la-letter-p-playful.la-on .la-letter-p-playful__fx-bowl9 { animation: la-letter-p-playful-bowl9 1.25s steps(1, end) both; }
.la-letter-p-playful:hover .la-letter-p-playful__fx-bowl10, .la-letter-p-playful.la-on .la-letter-p-playful__fx-bowl10 { animation: la-letter-p-playful-bowl10 1.25s steps(1, end) both; }
.la-letter-p-playful:hover .la-letter-p-playful__fx-bowl11, .la-letter-p-playful.la-on .la-letter-p-playful__fx-bowl11 { animation: la-letter-p-playful-bowl11 1.25s steps(1, end) both; }
@keyframes la-letter-p-playful-letter {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.6% { opacity: 0; animation-timing-function: steps(1, end); }
  94.4%, 100% { opacity: 1; }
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
  0%, 72% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.6%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-letter-p-playful-bang {
  0% { opacity: 0; transform: scale(0.55); stroke-width: 2px; animation-timing-function: steps(1, end); }
  51.28% { opacity: 1; transform: scale(0.55); stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.6% { opacity: 1; transform: scale(1); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  74.4% { opacity: 1; transform: scale(1.06); stroke-width: 0px; animation-timing-function: steps(1, end); }
  74.48%, 100% { opacity: 0; transform: scale(1.06); stroke-width: 0px; }
}
@keyframes la-letter-p-playful-jolt {
  0% { transform: none; animation-timing-function: linear; }
  51.2% { transform: none; animation-timing-function: steps(1, end); }
  51.28% { transform: translate(-1.6px, 0px); animation-timing-function: linear; }
  56% { transform: translate(-1.6px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.8%, 100% { transform: none; }
}
@keyframes la-letter-p-playful-bowl0 {
  0% { opacity: 0; }
  1.6% { opacity: 1; }
  5.14% { opacity: 0; }
}
@keyframes la-letter-p-playful-bowl1 {
  0% { opacity: 0; }
  5.14% { opacity: 1; }
  5.84% { opacity: 0; }
}
@keyframes la-letter-p-playful-bowl2 {
  0% { opacity: 0; }
  5.84% { opacity: 1; }
  6.82% { opacity: 0; }
}
@keyframes la-letter-p-playful-bowl3 {
  0% { opacity: 0; }
  6.82% { opacity: 1; }
  8.92% { opacity: 0; }
}
@keyframes la-letter-p-playful-bowl4 {
  0% { opacity: 0; }
  8.92% { opacity: 1; }
  20.62% { opacity: 0; }
}
@keyframes la-letter-p-playful-bowl5 {
  0% { opacity: 0; }
  20.62% { opacity: 1; }
  21.36% { opacity: 0; }
}
@keyframes la-letter-p-playful-bowl6 {
  0% { opacity: 0; }
  21.36% { opacity: 1; }
  22.48% { opacity: 0; }
}
@keyframes la-letter-p-playful-bowl7 {
  0% { opacity: 0; }
  22.48% { opacity: 1; }
  25.68% { opacity: 0; }
  33.02% { opacity: 1; }
  35.38% { opacity: 0; }
}
@keyframes la-letter-p-playful-bowl8 {
  0% { opacity: 0; }
  25.68% { opacity: 1; }
  33.02% { opacity: 0; }
  35.38% { opacity: 1; }
  36.1% { opacity: 0; }
}
@keyframes la-letter-p-playful-bowl9 {
  0% { opacity: 0; }
  36.1% { opacity: 1; }
  37.08% { opacity: 0; }
}
@keyframes la-letter-p-playful-bowl10 {
  0% { opacity: 0; }
  37.08% { opacity: 1; }
  39.06% { opacity: 0; }
}
@keyframes la-letter-p-playful-bowl11 {
  0% { opacity: 0; }
  39.06% { opacity: 1; }
  51.28% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-p-playful .la-letter-p-playful__letter, .la-letter-p-playful .la-letter-p-playful__fx-glint, .la-letter-p-playful .la-letter-p-playful__fx-stem, .la-letter-p-playful .la-letter-p-playful__fx-new, .la-letter-p-playful .la-letter-p-playful__fx-bang, .la-letter-p-playful .la-letter-p-playful__fx-bowl0, .la-letter-p-playful .la-letter-p-playful__fx-bowl1, .la-letter-p-playful .la-letter-p-playful__fx-bowl2, .la-letter-p-playful .la-letter-p-playful__fx-bowl3, .la-letter-p-playful .la-letter-p-playful__fx-bowl4, .la-letter-p-playful .la-letter-p-playful__fx-bowl5, .la-letter-p-playful .la-letter-p-playful__fx-bowl6, .la-letter-p-playful .la-letter-p-playful__fx-bowl7, .la-letter-p-playful .la-letter-p-playful__fx-bowl8, .la-letter-p-playful .la-letter-p-playful__fx-bowl9, .la-letter-p-playful .la-letter-p-playful__fx-bowl10, .la-letter-p-playful .la-letter-p-playful__fx-bowl11 { animation: none !important; } }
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
      <path className="la-letter-p-playful__fx-bowl0" d="M6 12C9 12 11 12 14 12C16.2 12 18 10.2 18 8C18 5.8 16.2 4 14 4C11 4 9 4 7 4C6.45 4 6 4.45 6 5" />
      <path className="la-letter-p-playful__fx-bowl1" d="M6 12C8.76 12.3 10.89 12.55 14 12.55C16.43 12.55 18.4 10.57 18.4 8.15C18.4 5.74 16.43 3.78 14 3.78C10.95 3.78 8.87 3.95 6.95 4.2C6.43 4.27 6 4.77 6 5.36" />
      <path className="la-letter-p-playful__fx-bowl2" d="M6 12C8.53 12.6 10.78 13.09 14 13.09C16.65 13.09 18.8 10.95 18.8 8.31C18.8 5.67 16.65 3.56 14 3.56C10.89 3.56 8.75 3.89 6.91 4.4C6.4 4.55 6 5.1 6 5.73" />
      <path className="la-letter-p-playful__fx-bowl3" d="M6 12C8.29 12.9 10.67 13.64 14 13.64C16.88 13.64 19.2 11.32 19.2 8.46C19.2 5.61 16.88 3.35 14 3.35C10.84 3.35 8.62 3.84 6.86 4.6C6.38 4.82 6 5.42 6 6.09" />
      <path className="la-letter-p-playful__fx-bowl4" d="M6 12C8.05 13.2 10.56 14.18 14 14.18C17.11 14.18 19.6 11.69 19.6 8.62C19.6 5.55 17.11 3.13 14 3.13C10.78 3.13 8.49 3.78 6.82 4.8C6.36 5.09 6 5.74 6 6.45" />
      <path className="la-letter-p-playful__fx-bowl5" d="M6 12C7.82 13.5 10.45 14.73 14 14.73C17.34 14.73 20 12.06 20 8.77C20 5.48 17.34 2.91 14 2.91C10.73 2.91 8.36 3.73 6.77 5C6.34 5.36 6 6.06 6 6.82" />
      <path className="la-letter-p-playful__fx-bowl6" d="M6 12C7.58 13.8 10.35 15.27 14 15.27C17.56 15.27 20.4 12.44 20.4 8.93C20.4 5.42 17.56 2.69 14 2.69C10.67 2.69 8.24 3.67 6.73 5.2C6.31 5.64 6 6.39 6 7.18" />
      <path className="la-letter-p-playful__fx-bowl7" d="M6 12C7.35 14.1 10.24 15.82 14 15.82C17.79 15.82 20.8 12.81 20.8 9.08C20.8 5.35 17.79 2.47 14 2.47C10.62 2.47 8.11 3.62 6.68 5.4C6.29 5.91 6 6.71 6 7.55" />
      <path className="la-letter-p-playful__fx-bowl8" d="M6 12C7.11 14.4 10.13 16.36 14 16.36C18.02 16.36 21.2 13.18 21.2 9.24C21.2 5.29 18.02 2.25 14 2.25C10.56 2.25 7.98 3.56 6.64 5.6C6.27 6.18 6 7.03 6 7.91" />
      <path className="la-letter-p-playful__fx-bowl9" d="M6 12C6.87 14.7 10.02 16.91 14 16.91C18.25 16.91 21.6 13.55 21.6 9.39C21.6 5.23 18.25 2.04 14 2.04C10.51 2.04 7.85 3.51 6.59 5.8C6.25 6.45 6 7.35 6 8.27" />
      <path className="la-letter-p-playful__fx-bowl10" d="M6 12C6.64 15 9.91 17.45 14 17.45C18.47 17.45 22 13.93 22 9.55C22 5.16 18.47 1.82 14 1.82C10.45 1.82 7.73 3.45 6.55 6C6.22 6.73 6 7.68 6 8.64" />
      <path className="la-letter-p-playful__fx-bowl11" d="M6 12C6.4 15.3 9.8 18 14 18C18.7 18 22.4 14.3 22.4 9.7C22.4 5.1 18.7 1.6 14 1.6C10.4 1.6 7.6 3.4 6.5 6.2C6.2 7 6 8 6 9" />
      <path className="la-letter-p-playful__fx-glint" strokeWidth={1.6} d="M15.5 5.2c1.5.3 2.6 1.3 3 2.7" />
      <path className="la-letter-p-playful__fx-new" pathLength={1} d="M6 12h8a4 4 0 0 0 0-8H7a1 1 0 0 0-1 1" />
      <path className="la-letter-p-playful__fx-bang" d="M18.8 11.64L21.76 12.78M15.99 14.23L17.21 17.01M12.01 14.23L10.79 17.01M12.01 5.37L10.79 2.59M15.99 5.37L17.21 2.59M18.8 7.96L21.76 6.82" />
    </svg>
  )
}

export default LetterPPlayfulIcon
