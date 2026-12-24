import { type SVGProps, useId } from 'react'

export interface HandPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Counting to five: the four fingers fold down into the palm and leave the thumb, one, then up they come in turn,
// two, three, four, five.
const css = `
.la-hand-playful .la-hand-playful__fx-fingers { opacity: 0; }
.la-hand-playful:hover .la-hand-playful__fx-fingers, .la-hand-playful.la-on .la-hand-playful__fx-fingers { animation: la-hand-playful-fingers-show 1.3s both; }
.la-hand-playful:hover .la-hand-playful__art, .la-hand-playful.la-on .la-hand-playful__art { animation: la-hand-playful-art-hide 1.3s both; }
.la-hand-playful:hover .la-hand-playful__fx-fingers-index, .la-hand-playful.la-on .la-hand-playful__fx-fingers-index { animation: la-hand-playful-index 1.3s both; }
.la-hand-playful:hover .la-hand-playful__fx-fingers-middle, .la-hand-playful.la-on .la-hand-playful__fx-fingers-middle { animation: la-hand-playful-middle 1.3s both; }
.la-hand-playful:hover .la-hand-playful__fx-fingers-ring, .la-hand-playful.la-on .la-hand-playful__fx-fingers-ring { animation: la-hand-playful-ring 1.3s both; }
.la-hand-playful:hover .la-hand-playful__fx-fingers-pinky, .la-hand-playful.la-on .la-hand-playful__fx-fingers-pinky { animation: la-hand-playful-pinky 1.3s both; }
.la-hand-playful:hover .la-hand-playful__hand, .la-hand-playful.la-on .la-hand-playful__hand { animation: la-hand-playful-nod 1.3s both; }
@keyframes la-hand-playful-fingers-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.54% { opacity: 1; animation-timing-function: steps(1, end); }
  95%, 100% { opacity: 0; }
}
@keyframes la-hand-playful-art-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.54% { opacity: 0; animation-timing-function: steps(1, end); }
  95%, 100% { opacity: 1; }
}
@keyframes la-hand-playful-index {
  0% { transform: none; animation-timing-function: steps(1, end); }
  3.08% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.62% { transform: translate(0px, 4.7px); animation-timing-function: steps(1, end); }
  33.08% { transform: translate(0px, 4.7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.08%, 100% { transform: none; }
}
@keyframes la-hand-playful-middle {
  0% { transform: none; animation-timing-function: steps(1, end); }
  4.23% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.77% { transform: translate(0px, 6.2px); animation-timing-function: steps(1, end); }
  48.46% { transform: translate(0px, 6.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58.46%, 100% { transform: none; }
}
@keyframes la-hand-playful-ring {
  0% { transform: none; animation-timing-function: steps(1, end); }
  5.38% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.92% { transform: translate(0px, 4.7px); animation-timing-function: steps(1, end); }
  63.85% { transform: translate(0px, 4.7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73.85%, 100% { transform: none; }
}
@keyframes la-hand-playful-pinky {
  0% { transform: none; animation-timing-function: steps(1, end); }
  6.54% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.08% { transform: translate(0px, 2.9px); animation-timing-function: steps(1, end); }
  79.23% { transform: translate(0px, 2.9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  89.23%, 100% { transform: none; }
}
@keyframes la-hand-playful-nod {
  0% { transform: none; animation-timing-function: steps(1, end); }
  11.54% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.15% { transform: translate(0px, 0.9px); animation-timing-function: steps(1, end); }
  33.08% { transform: translate(0px, 0.9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.46% { transform: translate(0px, -0.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.92% { transform: translate(0px, 0.9px); animation-timing-function: steps(1, end); }
  48.46% { transform: translate(0px, 0.9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.85% { transform: translate(0px, -0.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62.31% { transform: translate(0px, 0.9px); animation-timing-function: steps(1, end); }
  63.85% { transform: translate(0px, 0.9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69.23% { transform: translate(0px, -0.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.69% { transform: translate(0px, 0.9px); animation-timing-function: steps(1, end); }
  79.23% { transform: translate(0px, 0.9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  84.62% { transform: translate(0px, -0.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.08%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-hand-playful .la-hand-playful__fx-fingers, .la-hand-playful .la-hand-playful__art, .la-hand-playful .la-hand-playful__fx-fingers-index, .la-hand-playful .la-hand-playful__fx-fingers-middle, .la-hand-playful .la-hand-playful__fx-fingers-ring, .la-hand-playful .la-hand-playful__fx-fingers-pinky, .la-hand-playful .la-hand-playful__hand { animation: none !important; } }
`

export function HandPlayfulIcon({ size = 24, animate, className, ...props }: HandPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-hand-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-hand-playful-knuckles-${uid}`}>
          <path d="M3 0h22v11.4H3z" />
        </clipPath>
      </defs>
      <g className="la-hand-playful__hand">
        <g className="la-hand-playful__art">
          <path d="M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2" />
          <path d="M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2" />
          <path d="M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8" />
          <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
        </g>
        <g className="la-hand-playful__fx-fingers">
          <path className="la-hand-playful__fx-fingers-palm" d="M22 11.4V14a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15M6 11.4V14" />
          <g clipPath={`url(#la-hand-playful-knuckles-${uid})`}>
            <path className="la-hand-playful__fx-fingers-index" d="M10 10.5V6a2 2 0 0 0-4 0v8" />
            <path className="la-hand-playful__fx-fingers-middle" d="M14 10V4a2 2 0 0 0-4 0v7" />
            <path className="la-hand-playful__fx-fingers-ring" d="M18 11V6a2 2 0 0 0-4 0v5" />
            <path className="la-hand-playful__fx-fingers-pinky" d="M22 14V8a2 2 0 0 0-4 0v5" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default HandPlayfulIcon
