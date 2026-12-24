import type { SVGProps } from 'react'

export interface LetterBPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// B is for butterfly: the B steps to the middle and its mirror twin unfolds from the stem, and the two pairs of
// wings are a butterfly, solid with white spots; it flaps three times and flutters up, then folds one side away and
// is a B again.
const css = `
.la-letter-b-playful .la-letter-b-playful__wing { transform-box: view-box; transform-origin: 6px 12px; }
.la-letter-b-playful .la-letter-b-playful__fx-twin { transform-box: view-box; transform-origin: 6px 12px; }
.la-letter-b-playful .la-letter-b-playful__fx-twin { opacity: 0; }
.la-letter-b-playful .la-letter-b-playful__fx-fly { opacity: 0; }
.la-letter-b-playful .la-letter-b-playful__right, .la-letter-b-playful .la-letter-b-playful__left { transform-box: view-box; transform-origin: 12px 12px; }
.la-letter-b-playful:hover .la-letter-b-playful__wing, .la-letter-b-playful.la-on .la-letter-b-playful__wing { animation: la-letter-b-playful-wing 1.25s both, la-letter-b-playful-wing-hide 1.25s both; }
.la-letter-b-playful:hover .la-letter-b-playful__fx-twin, .la-letter-b-playful.la-on .la-letter-b-playful__fx-twin { animation: la-letter-b-playful-twin 1.25s both, la-letter-b-playful-twin-show 1.25s both; }
.la-letter-b-playful:hover .la-letter-b-playful__fx-fly, .la-letter-b-playful.la-on .la-letter-b-playful__fx-fly { animation: la-letter-b-playful-fly-show 1.25s both; }
.la-letter-b-playful:hover .la-letter-b-playful__right, .la-letter-b-playful.la-on .la-letter-b-playful__right { animation: la-letter-b-playful-flap-r 1.25s both; }
.la-letter-b-playful:hover .la-letter-b-playful__left, .la-letter-b-playful.la-on .la-letter-b-playful__left { animation: la-letter-b-playful-flap-l 1.25s both; }
.la-letter-b-playful:hover .la-letter-b-playful__up, .la-letter-b-playful.la-on .la-letter-b-playful__up { animation: la-letter-b-playful-flutter 1.25s both; }
@keyframes la-letter-b-playful-wing {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.4% { transform: translateX(6px) scaleX(0.8); animation-timing-function: linear; }
  79.2% { transform: translateX(6px) scaleX(0.8); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-letter-b-playful-wing-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  20.8% { opacity: 0; animation-timing-function: steps(1, end); }
  76% { opacity: 0; animation-timing-function: ease-in; }
  87%, 100% { opacity: 1; }
}
@keyframes la-letter-b-playful-twin {
  0% { transform: translateX(6px) scaleX(-.01); animation-timing-function: steps(1, end); }
  8% { transform: translateX(6px) scaleX(-.01); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20% { transform: translateX(6px) scaleX(-0.8); animation-timing-function: linear; }
  76% { transform: translateX(6px) scaleX(-0.8); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  85.6%, 100% { transform: translateX(6px) scaleX(-.01); }
}
@keyframes la-letter-b-playful-twin-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8% { opacity: 1; animation-timing-function: steps(1, end); }
  20.8% { opacity: 0; animation-timing-function: steps(1, end); }
  76% { opacity: 0; animation-timing-function: linear; }
  81% { opacity: 1; animation-timing-function: steps(1, end); }
  85.6%, 100% { opacity: 0; }
}
@keyframes la-letter-b-playful-fly-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  20.8% { opacity: 1; animation-timing-function: steps(1, end); }
  76.0% { opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  89%, 100% { opacity: 0; }
}
@keyframes la-letter-b-playful-flap-r {
  0% { transform: none; animation-timing-function: linear; }
  26.4% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32% { transform: scaleX(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46.4% { transform: scaleX(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.4% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60.8% { transform: scaleX(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68.8%, 100% { transform: none; }
}
@keyframes la-letter-b-playful-flap-l {
  0% { transform: scaleX(-1); animation-timing-function: linear; }
  26.4% { transform: scaleX(-1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32% { transform: scaleX(-0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { transform: scaleX(-1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46.4% { transform: scaleX(-0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.4% { transform: scaleX(-1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60.8% { transform: scaleX(-0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68.8% { transform: scaleX(-1); animation-timing-function: linear; }
  99.92% { transform: scaleX(-1); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-letter-b-playful-flutter {
  0% { transform: none; animation-timing-function: linear; }
  26.4% { transform: translate(0px, 0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32% { transform: translate(0px, -1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.8% { transform: translate(0px, 0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.4% { transform: translate(0px, -1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.2% { transform: translate(0px, 0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.8% { transform: translate(0px, -1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-b-playful .la-letter-b-playful__wing, .la-letter-b-playful .la-letter-b-playful__fx-twin, .la-letter-b-playful .la-letter-b-playful__fx-fly, .la-letter-b-playful .la-letter-b-playful__right, .la-letter-b-playful .la-letter-b-playful__left, .la-letter-b-playful .la-letter-b-playful__up { animation: none !important; } }
`

export function LetterBPlayfulIcon({ size = 24, animate, className, ...props }: LetterBPlayfulIconProps) {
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
      className={`la-letter-b-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-b-playful__wing" d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8" />
      <path className="la-letter-b-playful__fx-twin" d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8" />
      <g className="la-letter-b-playful__fx-fly">
        <g className="la-letter-b-playful__up">
          <path className="la-letter-b-playful__fx-fly-bit" strokeWidth={1.6} d="M9.4 2.6C11 3.2 12 5 12 7M14.6 2.6C13 3.2 12 5 12 7" />
          <path className="la-letter-b-playful__fx-fly-bit" strokeWidth={1.8} d="M12 8v11" />
          <g className="la-letter-b-playful__right">
            <path className="la-letter-b-playful__fx-fly-bit" fill="currentColor" stroke="none" fillRule="evenodd" d="M13.4 11.2C13.6 6.6 16.8 3 20.6 3 23.4 3 23.5 6.6 22 9.2 21 11 19.4 12 17.6 12.4 20.2 12.8 21.2 15 20.4 17.6 19.2 21.4 14.6 21.4 13.4 16.4zM18.2 7.4a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0zM16 16.2a1.2 1.2 0 1 0 2.4 0 1.2 1.2 0 1 0-2.4 0z" />
          </g>
          <g className="la-letter-b-playful__left">
            <path className="la-letter-b-playful__fx-fly-bit" fill="currentColor" stroke="none" fillRule="evenodd" d="M13.4 11.2C13.6 6.6 16.8 3 20.6 3 23.4 3 23.5 6.6 22 9.2 21 11 19.4 12 17.6 12.4 20.2 12.8 21.2 15 20.4 17.6 19.2 21.4 14.6 21.4 13.4 16.4zM18.2 7.4a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0zM16 16.2a1.2 1.2 0 1 0 2.4 0 1.2 1.2 0 1 0-2.4 0z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default LetterBPlayfulIcon
