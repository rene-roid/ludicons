import { type SVGProps, useId } from 'react'

export interface LetterFPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// F is for flag, a Finnish one: the cloth rolls out from the pole between the two arms, white cross and all, waves
// run along it in the wind, and it is rolled in again.
const css = `
.la-letter-f-playful .la-letter-f-playful__fx-flag { opacity: 0; }
.la-letter-f-playful .la-letter-f-playful__open { transform: translateX(-17px); }
.la-letter-f-playful:hover .la-letter-f-playful__letter, .la-letter-f-playful.la-on .la-letter-f-playful__letter { animation: la-letter-f-playful-letter 1.25s both; }
.la-letter-f-playful:hover .la-letter-f-playful__fx-flag, .la-letter-f-playful.la-on .la-letter-f-playful__fx-flag { animation: la-letter-f-playful-flag 1.25s both; }
.la-letter-f-playful:hover .la-letter-f-playful__cloth, .la-letter-f-playful.la-on .la-letter-f-playful__cloth { animation: la-letter-f-playful-wave 1.25s both; }
.la-letter-f-playful:hover .la-letter-f-playful__cross, .la-letter-f-playful.la-on .la-letter-f-playful__cross { animation: la-letter-f-playful-cross 1.25s both; }
.la-letter-f-playful:hover .la-letter-f-playful__open, .la-letter-f-playful.la-on .la-letter-f-playful__open { animation: la-letter-f-playful-roll 1.25s both; }
.la-letter-f-playful:hover .la-letter-f-playful__arm-a, .la-letter-f-playful.la-on .la-letter-f-playful__arm-a { animation: la-letter-f-playful-arms 1.25s both; }
.la-letter-f-playful:hover .la-letter-f-playful__arm-b, .la-letter-f-playful.la-on .la-letter-f-playful__arm-b { animation: la-letter-f-playful-arms 1.25s both; }
@keyframes la-letter-f-playful-letter {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3.2% { opacity: 0; animation-timing-function: steps(1, end); }
  90.4%, 100% { opacity: 1; }
}
@keyframes la-letter-f-playful-flag {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.2% { opacity: 1; animation-timing-function: steps(1, end); }
  90.4%, 100% { opacity: 0; }
}
@keyframes la-letter-f-playful-wave {
  0% { d: path("M6 4C7 4 8 4 9 4C10 4 11 4 12 4C13 4 14 4 15 4C16 4 17 4 18 4L18 12C17 12 16 12 15 12C14 12 13 12 12 12C11 12 10 12 9 12C8 12 7 12 6 12Z"); animation-timing-function: linear; }
  3.2% { d: path("M6 4C7 4 8 4 9 4C10 4 11 4 12 4C13 4 14 4 15 4C16 4 17 4 18 4L18 12C17 12 16 12 15 12C14 12 13 12 12 12C11 12 10 12 9 12C8 12 7 12 6 12Z"); animation-timing-function: linear; }
  12% { d: path("M6 4C7.25 4 8.5 4.16 9.75 4.13C11 4.1 12.25 3.88 13.5 3.78C14.75 3.68 16 3.81 17.25 4.05C18.5 4.28 19.75 4.47 21 4.3L21 12.3C19.75 12.47 18.5 12.28 17.25 12.05C16 11.81 14.75 11.68 13.5 11.78C12.25 11.88 11 12.1 9.75 12.13C8.5 12.16 7.25 12 6 12Z"); animation-timing-function: linear; }
  19.6% { d: path("M6 4C7.25 2.75 8.5 3.88 9.75 4.35C11 4.82 12.25 5.06 13.5 4.43C14.75 3.8 16 2.59 17.25 2.62C18.5 2.66 19.75 4.13 21 5.11L21 13.11C19.75 12.13 18.5 10.66 17.25 10.62C16 10.59 14.75 11.8 13.5 12.43C12.25 13.06 11 12.82 9.75 12.35C8.5 11.88 7.25 10.73 6 12Z"); animation-timing-function: linear; }
  27.2% { d: path("M6 4C7.25 3.99 8.5 3.34 9.75 3.46C11 3.58 12.25 4.53 13.5 4.95C14.75 5.37 16 4.8 17.25 3.8C18.5 2.8 19.75 2 21 2.72L21 10.72C19.75 10 18.5 10.8 17.25 11.8C16 12.8 14.75 13.37 13.5 12.95C12.25 12.53 11 11.58 9.75 11.46C8.5 11.34 7.25 11.99 6 12Z"); animation-timing-function: linear; }
  34.8% { d: path("M6 4C7.25 5.25 8.5 4.12 9.75 3.65C11 3.18 12.25 2.94 13.5 3.57C14.75 4.2 16 5.41 17.25 5.38C18.5 5.34 19.75 3.86 21 2.88L21 10.88C19.75 11.86 18.5 13.34 17.25 13.38C16 13.41 14.75 12.2 13.5 11.57C12.25 10.94 11 11.18 9.75 11.65C8.5 12.12 7.25 13.27 6 12Z"); animation-timing-function: linear; }
  42.4% { d: path("M6 4C7.25 4.01 8.5 4.66 9.75 4.54C11 4.42 12.25 3.47 13.5 3.05C14.75 2.63 16 3.2 17.25 4.2C18.5 5.2 19.75 6 21 5.28L21 13.28C19.75 14 18.5 13.2 17.25 12.2C16 11.2 14.75 10.63 13.5 11.05C12.25 11.47 11 12.42 9.75 12.54C8.5 12.66 7.25 12.01 6 12Z"); animation-timing-function: linear; }
  50% { d: path("M6 4C7.25 2.75 8.5 3.88 9.75 4.35C11 4.82 12.25 5.06 13.5 4.43C14.75 3.8 16 2.59 17.25 2.63C18.5 2.66 19.75 4.14 21 5.12L21 13.12C19.75 12.14 18.5 10.66 17.25 10.63C16 10.59 14.75 11.8 13.5 12.43C12.25 13.06 11 12.82 9.75 12.35C8.5 11.88 7.25 10.73 6 12Z"); animation-timing-function: linear; }
  57.6% { d: path("M6 4C7.25 3.99 8.5 3.34 9.75 3.46C11 3.58 12.25 4.54 13.5 4.95C14.75 5.37 16 4.79 17.25 3.8C18.5 2.8 19.75 2 21 2.72L21 10.72C19.75 10 18.5 10.8 17.25 11.8C16 12.79 14.75 13.37 13.5 12.95C12.25 12.54 11 11.58 9.75 11.46C8.5 11.34 7.25 11.99 6 12Z"); animation-timing-function: linear; }
  65.2% { d: path("M6 4C7.25 5.25 8.5 4.12 9.75 3.65C11 3.18 12.25 2.94 13.5 3.57C14.75 4.2 16 5.41 17.25 5.37C18.5 5.33 19.75 3.86 21 2.88L21 10.88C19.75 11.86 18.5 13.33 17.25 13.37C16 13.41 14.75 12.2 13.5 11.57C12.25 10.94 11 11.18 9.75 11.65C8.5 12.12 7.25 13.27 6 12Z"); animation-timing-function: linear; }
  72.8% { d: path("M6 4C7.25 4.02 8.5 4.66 9.75 4.54C11 4.41 12.25 3.46 13.5 3.05C14.75 2.63 16 3.21 17.25 4.21C18.5 5.2 19.75 6 21 5.28L21 13.28C19.75 14 18.5 13.2 17.25 12.21C16 11.21 14.75 10.63 13.5 11.05C12.25 11.46 11 12.41 9.75 12.54C8.5 12.66 7.25 12.02 6 12Z"); animation-timing-function: linear; }
  80.8% { d: path("M6 4C7.25 3.85 8.5 3.99 9.75 4.04C11 4.1 12.25 4.12 13.5 4.05C14.75 3.97 16 3.83 17.25 3.84C18.5 3.85 19.75 4.02 21 4.14L21 12.14C19.75 12.02 18.5 11.85 17.25 11.84C16 11.83 14.75 11.97 13.5 12.05C12.25 12.12 11 12.1 9.75 12.04C8.5 11.99 7.25 11.85 6 12Z"); animation-timing-function: linear; }
  90.4%, 100% { d: path("M6 4C7 4 8 4 9 4C10 4 11 4 12 4C13 4 14 4 15 4C16 4 17 4 18 4L18 12C17 12 16 12 15 12C14 12 13 12 12 12C11 12 10 12 9 12C8 12 7 12 6 12Z"); }
}
@keyframes la-letter-f-playful-cross {
  0% { d: path("M6 8C7 8 8 8 9 8C10 8 11 8 12 8C13 8 14 8 15 8C16 8 17 8 18 8"); animation-timing-function: linear; }
  3.2% { d: path("M6 8C7 8 8 8 9 8C10 8 11 8 12 8C13 8 14 8 15 8C16 8 17 8 18 8"); animation-timing-function: linear; }
  12% { d: path("M6 8C7.25 8 8.5 8.16 9.75 8.13C11 8.1 12.25 7.88 13.5 7.78C14.75 7.68 16 7.81 17.25 8.05C18.5 8.28 19.75 8.47 21 8.3"); animation-timing-function: linear; }
  19.6% { d: path("M6 8C7.25 6.75 8.5 7.88 9.75 8.35C11 8.82 12.25 9.06 13.5 8.43C14.75 7.8 16 6.59 17.25 6.62C18.5 6.66 19.75 8.13 21 9.11"); animation-timing-function: linear; }
  27.2% { d: path("M6 8C7.25 7.99 8.5 7.34 9.75 7.46C11 7.58 12.25 8.53 13.5 8.95C14.75 9.37 16 8.8 17.25 7.8C18.5 6.8 19.75 6 21 6.72"); animation-timing-function: linear; }
  34.8% { d: path("M6 8C7.25 9.25 8.5 8.12 9.75 7.65C11 7.18 12.25 6.94 13.5 7.57C14.75 8.2 16 9.41 17.25 9.38C18.5 9.34 19.75 7.86 21 6.88"); animation-timing-function: linear; }
  42.4% { d: path("M6 8C7.25 8.01 8.5 8.66 9.75 8.54C11 8.42 12.25 7.47 13.5 7.05C14.75 6.63 16 7.2 17.25 8.2C18.5 9.2 19.75 10 21 9.28"); animation-timing-function: linear; }
  50% { d: path("M6 8C7.25 6.75 8.5 7.88 9.75 8.35C11 8.82 12.25 9.06 13.5 8.43C14.75 7.8 16 6.59 17.25 6.63C18.5 6.66 19.75 8.14 21 9.12"); animation-timing-function: linear; }
  57.6% { d: path("M6 8C7.25 7.99 8.5 7.34 9.75 7.46C11 7.58 12.25 8.54 13.5 8.95C14.75 9.37 16 8.79 17.25 7.8C18.5 6.8 19.75 6 21 6.72"); animation-timing-function: linear; }
  65.2% { d: path("M6 8C7.25 9.25 8.5 8.12 9.75 7.65C11 7.18 12.25 6.94 13.5 7.57C14.75 8.2 16 9.41 17.25 9.37C18.5 9.33 19.75 7.86 21 6.88"); animation-timing-function: linear; }
  72.8% { d: path("M6 8C7.25 8.02 8.5 8.66 9.75 8.54C11 8.41 12.25 7.46 13.5 7.05C14.75 6.63 16 7.21 17.25 8.21C18.5 9.2 19.75 10 21 9.28"); animation-timing-function: linear; }
  80.8% { d: path("M6 8C7.25 7.85 8.5 7.99 9.75 8.04C11 8.1 12.25 8.12 13.5 8.05C14.75 7.97 16 7.83 17.25 7.84C18.5 7.85 19.75 8.02 21 8.14"); animation-timing-function: linear; }
  90.4%, 100% { d: path("M6 8C7 8 8 8 9 8C10 8 11 8 12 8C13 8 14 8 15 8C16 8 17 8 18 8"); }
}
@keyframes la-letter-f-playful-roll {
  0% { transform: translate(-15px, 0px); animation-timing-function: linear; }
  3.2% { transform: translate(-15px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.4% { transform: none; animation-timing-function: linear; }
  74.4% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.8% { transform: translate(-15px, 0px); animation-timing-function: steps(1, end); }
  91.2%, 100% { transform: none; }
}
@keyframes la-letter-f-playful-arms {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  14.4% { opacity: 0; animation-timing-function: steps(1, end); }
  76.8%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-f-playful .la-letter-f-playful__letter, .la-letter-f-playful .la-letter-f-playful__fx-flag, .la-letter-f-playful .la-letter-f-playful__cloth, .la-letter-f-playful .la-letter-f-playful__cross, .la-letter-f-playful .la-letter-f-playful__open, .la-letter-f-playful .la-letter-f-playful__arm-a, .la-letter-f-playful .la-letter-f-playful__arm-b { animation: none !important; } }
`

export function LetterFPlayfulIcon({ size = 24, animate, className, ...props }: LetterFPlayfulIconProps) {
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
      className={`la-letter-f-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-letter-f-playful-unrolled-${uid}`}>
          <path className="la-letter-f-playful__open" d="M5 0h19v18H5z" />
        </clipPath>
        <mask id={`la-letter-f-playful-white-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <g stroke="#000" strokeWidth={1.8} strokeLinecap="butt">
            <path className="la-letter-f-playful__cross" d="M6 8C7 8 8 8 9 8C10 8 11 8 12 8C13 8 14 8 15 8C16 8 17 8 18 8" />
            <path d="M10.8 0v18" />
          </g>
        </mask>
      </defs>
      <g className="la-letter-f-playful__letter">
        <path d="M6 12h8" />
        <path d="M6 20V5a1 1 0 0 1 1-1h11" />
      </g>
      <g className="la-letter-f-playful__fx-flag">
        <path className="la-letter-f-playful__fx-flag-bit" d="M6 20V5a1 1 0 0 1 1-1" />
        <path className="la-letter-f-playful__fx-flag-bit la-letter-f-playful__arm-a" d="M6 12h8" />
        <path className="la-letter-f-playful__fx-flag-bit la-letter-f-playful__arm-b" d="M7 4h11" />
        <g clipPath={`url(#la-letter-f-playful-unrolled-${uid})`}>
          <g mask={`url(#la-letter-f-playful-white-${uid})`}>
            <path className="la-letter-f-playful__fx-flag-bit la-letter-f-playful__cloth" fill="currentColor" d="M6 4C7 4 8 4 9 4C10 4 11 4 12 4C13 4 14 4 15 4C16 4 17 4 18 4L18 12C17 12 16 12 15 12C14 12 13 12 12 12C11 12 10 12 9 12C8 12 7 12 6 12Z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default LetterFPlayfulIcon
