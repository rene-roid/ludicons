import { type SVGProps, useId } from 'react'

export interface LetterXPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// X is for crossbones: knobs pop out at the ends of the X, a skull pops up in front of it, and the pirate flag
// cackles, jaw clacking, ha, ha, ha; then the skull ducks away and leaves an X.
const css = `
.la-letter-x-playful .la-letter-x-playful__fx-knobs { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-letter-x-playful .la-letter-x-playful__fx-skull { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-letter-x-playful .la-letter-x-playful__fx-halo { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-letter-x-playful:hover .la-letter-x-playful__fx-knobs, .la-letter-x-playful.la-on .la-letter-x-playful__fx-knobs { animation: la-letter-x-playful-knobs 1.25s both; }
.la-letter-x-playful:hover .la-letter-x-playful__fx-skull, .la-letter-x-playful.la-on .la-letter-x-playful__fx-skull { animation: la-letter-x-playful-skull 1.25s both; }
.la-letter-x-playful:hover .la-letter-x-playful__fx-halo, .la-letter-x-playful.la-on .la-letter-x-playful__fx-halo { animation: la-letter-x-playful-skull 1.25s both; }
.la-letter-x-playful:hover .la-letter-x-playful__jaw, .la-letter-x-playful.la-on .la-letter-x-playful__jaw { animation: la-letter-x-playful-cackle 1.25s both; }
.la-letter-x-playful:hover .la-letter-x-playful__cranium, .la-letter-x-playful.la-on .la-letter-x-playful__cranium { animation: la-letter-x-playful-nod 1.25s both; }
@keyframes la-letter-x-playful-knobs {
  0% { opacity: 0; transform: scale(0.7); animation-timing-function: steps(1, end); }
  3.2% { opacity: 1; transform: scale(0.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12% { opacity: 1; transform: none; animation-timing-function: linear; }
  84% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90.4% { opacity: 1; transform: scale(0.7); animation-timing-function: steps(1, end); }
  90.48%, 100% { opacity: 0; transform: scale(0.7); }
}
@keyframes la-letter-x-playful-skull {
  0% { opacity: 0; transform: scale(0.2); animation-timing-function: steps(1, end); }
  10.4% { opacity: 1; transform: scale(0.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.6% { opacity: 1; transform: none; animation-timing-function: linear; }
  80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87.2% { opacity: 1; transform: scale(0.2); animation-timing-function: steps(1, end); }
  87.28%, 100% { opacity: 0; transform: scale(0.2); }
}
@keyframes la-letter-x-playful-cackle {
  0% { transform: none; animation-timing-function: linear; }
  28.8% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.4% { transform: translate(0px, 1.9px); animation-timing-function: linear; }
  37.6% { transform: translate(0px, 1.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  42.4% { transform: none; }
  43.2% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.8% { transform: translate(0px, 1.9px); animation-timing-function: linear; }
  52% { transform: translate(0px, 1.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56.8% { transform: none; }
  57.6% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.2% { transform: translate(0px, 1.9px); animation-timing-function: linear; }
  66.4% { transform: translate(0px, 1.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  71.2%, 100% { transform: none; }
}
@keyframes la-letter-x-playful-nod {
  0% { transform: none; animation-timing-function: linear; }
  28.8% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.4% { transform: translate(0px, -0.9px); animation-timing-function: linear; }
  37.6% { transform: translate(0px, -0.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  42.4% { transform: none; }
  43.2% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.8% { transform: translate(0px, -0.9px); animation-timing-function: linear; }
  52% { transform: translate(0px, -0.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56.8% { transform: none; }
  57.6% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.2% { transform: translate(0px, -0.9px); animation-timing-function: linear; }
  66.4% { transform: translate(0px, -0.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  71.2%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-x-playful .la-letter-x-playful__fx-knobs, .la-letter-x-playful .la-letter-x-playful__fx-skull, .la-letter-x-playful .la-letter-x-playful__fx-halo, .la-letter-x-playful .la-letter-x-playful__jaw, .la-letter-x-playful .la-letter-x-playful__cranium { animation: none !important; } }
`

export function LetterXPlayfulIcon({ size = 24, animate, className, ...props }: LetterXPlayfulIconProps) {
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
      className={`la-letter-x-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-letter-x-playful-behind-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <g className="la-letter-x-playful__fx-halo" fill="#000" stroke="#000" strokeWidth={2.4}>
            <path d="M12 3.6c3.8 0 6.3 2.5 6.3 5.9 0 2.3-1.1 3.9-2.8 4.9v.9H8.5v-.9c-1.7-1-2.8-2.6-2.8-4.9 0-3.4 2.5-5.9 6.3-5.9z" />
            <path d="M8.5 15h7v4.2h-7z" />
          </g>
        </mask>
        <mask id={`la-letter-x-playful-sockets-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <g fill="#000" stroke="none">
            <circle cx="9.4" cy="9.9" r="1.7" />
            <circle cx="14.6" cy="9.9" r="1.7" />
            <path d="m12 11.9 1 1.9h-2z" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-letter-x-playful-behind-${uid})`}>
        <path d="M18 4 6 20" />
        <path d="m6 4 12 16" />
        <path className="la-letter-x-playful__fx-knobs" fill="currentColor" stroke="none" d="M3.1 4.9a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0zM5.5 3.1a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0zM17.5 4.9a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0zM15.1 3.1a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0zM3.1 19.1a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0zM5.5 20.9a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0zM17.5 19.1a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0zM15.1 20.9a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0z" />
      </g>
      <g className="la-letter-x-playful__fx-skull">
        <g className="la-letter-x-playful__cranium">
          <path className="la-letter-x-playful__fx-skull-bit" fill="currentColor" stroke="none" mask={`url(#la-letter-x-playful-sockets-${uid})`} d="M12 3.6c3.8 0 6.3 2.5 6.3 5.9 0 2.3-1.1 3.9-2.8 4.9v.9H8.5v-.9c-1.7-1-2.8-2.6-2.8-4.9 0-3.4 2.5-5.9 6.3-5.9z" />
        </g>
        <g className="la-letter-x-playful__jaw">
          <path className="la-letter-x-playful__fx-skull-bit" fill="currentColor" stroke="none" d="M8.9 16.1h6.2v.9a2 2 0 0 1-2 2h-2.2a2 2 0 0 1-2-2z" />
        </g>
      </g>
    </svg>
  )
}

export default LetterXPlayfulIcon
