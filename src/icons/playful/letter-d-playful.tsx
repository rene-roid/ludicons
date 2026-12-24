import { type SVGProps, useId } from 'react'

export interface LetterDPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// D is for :D, the big grin: the D rolls over onto its round belly, two happy eyes pop up above it, and the wide
// open mouth goes dark with a tongue in it and laughs, ha, ha, ha; then it rolls back up onto its feet.
const css = `
.la-letter-d-playful .la-letter-d-playful__letter { transform-box: view-box; transform-origin: 12.5px 12px; }
.la-letter-d-playful .la-letter-d-playful__fx-ink { opacity: 0; }
.la-letter-d-playful .la-letter-d-playful__fx-eyes { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-letter-d-playful:hover .la-letter-d-playful__letter, .la-letter-d-playful.la-on .la-letter-d-playful__letter { animation: la-letter-d-playful-roll 1.25s both; }
.la-letter-d-playful:hover .la-letter-d-playful__fx-ink, .la-letter-d-playful.la-on .la-letter-d-playful__fx-ink { animation: la-letter-d-playful-ink-show 1.25s both; }
.la-letter-d-playful:hover .la-letter-d-playful__fx-eyes, .la-letter-d-playful.la-on .la-letter-d-playful__fx-eyes { animation: la-letter-d-playful-eyes 1.25s both; }
.la-letter-d-playful:hover .la-letter-d-playful__face, .la-letter-d-playful.la-on .la-letter-d-playful__face { animation: la-letter-d-playful-laugh 1.25s both; }
@keyframes la-letter-d-playful-roll {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.8% { transform: translate(-.5px, 3px) rotate(90deg) scale(.86); animation-timing-function: linear; }
  76.8% { transform: translate(-.5px, 3px) rotate(90deg) scale(.86); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-letter-d-playful-ink-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  23.2% { opacity: 1; animation-timing-function: steps(1, end); }
  76%, 100% { opacity: 0; }
}
@keyframes la-letter-d-playful-eyes {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  20% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.8% { opacity: 1; transform: none; animation-timing-function: linear; }
  74.4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80.8% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  80.88%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-letter-d-playful-laugh {
  0% { transform: none; animation-timing-function: linear; }
  32% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36% { transform: translate(0px, -1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.8% { transform: none; }
  45.6% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.6% { transform: translate(0px, -1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58.4% { transform: none; }
  59.2% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.2% { transform: translate(0px, -1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-d-playful .la-letter-d-playful__letter, .la-letter-d-playful .la-letter-d-playful__fx-ink, .la-letter-d-playful .la-letter-d-playful__fx-eyes, .la-letter-d-playful .la-letter-d-playful__face { animation: none !important; } }
`

export function LetterDPlayfulIcon({ size = 24, animate, className, ...props }: LetterDPlayfulIconProps) {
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
      className={`la-letter-d-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-letter-d-playful-mouth-${uid}`}>
          <path d="M11 4a8 8 0 0 1 0 16H6.406A.406.406 0 0 1 6 19.594V4.406A.406.406 0 0 1 6.406 4z" />
        </clipPath>
        <mask id={`la-letter-d-playful-tongue-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <circle cx="19.6" cy="12" r="4.4" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-letter-d-playful__face">
        <path className="la-letter-d-playful__fx-eyes" d="M5 6q2.2-3.6 4.4 0m5.2 0q2.2-3.6 4.4 0" />
        <g className="la-letter-d-playful__letter">
          <path d="M11 4a8 8 0 0 1 0 16H6.406A.406.406 0 0 1 6 19.594V4.406A.406.406 0 0 1 6.406 4z" />
          <g clipPath={`url(#la-letter-d-playful-mouth-${uid})`}>
            <g mask={`url(#la-letter-d-playful-tongue-${uid})`}>
              <path className="la-letter-d-playful__fx-ink" fill="currentColor" stroke="none" d="M5 3h15v18H5z" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default LetterDPlayfulIcon
