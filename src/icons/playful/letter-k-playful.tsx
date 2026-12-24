import type { SVGProps } from 'react'

export interface LetterKPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// K is for kick: a ball drops out of the sky, the leg swings back and volleys it, bang, straight up out of the
// picture, stays up in the air for a moment and is put down again.
const css = `
.la-letter-k-playful { overflow: visible; }
.la-letter-k-playful .la-letter-k-playful__leg { transform-box: view-box; transform-origin: 9px 12px; }
.la-letter-k-playful .la-letter-k-playful__body { transform-box: view-box; transform-origin: 6px 20px; }
.la-letter-k-playful .la-letter-k-playful__fx-ball { opacity: 0; }
.la-letter-k-playful:hover .la-letter-k-playful__leg, .la-letter-k-playful.la-on .la-letter-k-playful__leg { animation: la-letter-k-playful-leg 1.15s both; }
.la-letter-k-playful:hover .la-letter-k-playful__body, .la-letter-k-playful.la-on .la-letter-k-playful__body { animation: la-letter-k-playful-back 1.15s both; }
.la-letter-k-playful:hover .la-letter-k-playful__fx-ball, .la-letter-k-playful.la-on .la-letter-k-playful__fx-ball { animation: la-letter-k-playful-ball 1.15s both; }
@keyframes la-letter-k-playful-leg {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.48% { transform: rotate(27deg); animation-timing-function: linear; }
  28.7% { transform: rotate(27deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36.52% { transform: rotate(-22deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.48% { transform: rotate(-52deg); animation-timing-function: linear; }
  60.87% { transform: rotate(-52deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.48%, 100% { transform: none; }
}
@keyframes la-letter-k-playful-back {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.48% { transform: none; animation-timing-function: linear; }
  28.7% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36.52% { transform: rotate(-6deg); animation-timing-function: linear; }
  60.87% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.48%, 100% { transform: none; }
}
@keyframes la-letter-k-playful-ball {
  0% { opacity: 0; transform: translate(21px, -4px); animation-timing-function: steps(1, end); }
  5.22% { opacity: 1; transform: translate(21px, -4px); animation-timing-function: cubic-bezier(.4, 0, 1, .7); }
  35.65% { opacity: 1; transform: translate(21px, 14.4px); animation-timing-function: cubic-bezier(0, .4, .6, 1); }
  57.39% { opacity: 1; transform: translate(21.4px, -5px); animation-timing-function: steps(1, end); }
  57.48%, 100% { opacity: 0; transform: translate(21.4px, -5px); }
}
@media (prefers-reduced-motion: reduce) { .la-letter-k-playful .la-letter-k-playful__leg, .la-letter-k-playful .la-letter-k-playful__body, .la-letter-k-playful .la-letter-k-playful__fx-ball { animation: none !important; } }
`

export function LetterKPlayfulIcon({ size = 24, animate, className, ...props }: LetterKPlayfulIconProps) {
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
      className={`la-letter-k-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-letter-k-playful__body">
        <path d="M17 4 6 15" />
        <path d="M6 20V4" />
        <path className="la-letter-k-playful__leg" d="m9 12 8 8" />
      </g>
      <circle className="la-letter-k-playful__fx-ball" r="2.7" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default LetterKPlayfulIcon
