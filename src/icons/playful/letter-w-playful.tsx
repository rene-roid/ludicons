import { type SVGProps, useId } from 'react'

export interface LetterWPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// W is for winner: the W's two points are pulled up and spread into a base, and it is a solid gold crown; a jewel
// pops onto each of its three tips, it is held up high, and then it is a W again.
const css = `
.la-letter-w-playful .la-letter-w-playful__fx-crown { opacity: 0; }
.la-letter-w-playful .la-letter-w-playful__fx-gem-a { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-letter-w-playful .la-letter-w-playful__fx-gem-b { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-letter-w-playful .la-letter-w-playful__fx-gem-c { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-letter-w-playful .la-letter-w-playful__fx-band { opacity: 0; }
.la-letter-w-playful:hover .la-letter-w-playful__letter, .la-letter-w-playful.la-on .la-letter-w-playful__letter { animation: la-letter-w-playful-letter 1.25s both; }
.la-letter-w-playful:hover .la-letter-w-playful__fx-crown, .la-letter-w-playful.la-on .la-letter-w-playful__fx-crown { animation: la-letter-w-playful-crown 1.25s both; }
.la-letter-w-playful:hover .la-letter-w-playful__fx-gem-a, .la-letter-w-playful.la-on .la-letter-w-playful__fx-gem-a { animation: la-letter-w-playful-gem-a 1.25s both; }
.la-letter-w-playful:hover .la-letter-w-playful__fx-gem-b, .la-letter-w-playful.la-on .la-letter-w-playful__fx-gem-b { animation: la-letter-w-playful-gem-b 1.25s both; }
.la-letter-w-playful:hover .la-letter-w-playful__fx-gem-c, .la-letter-w-playful.la-on .la-letter-w-playful__fx-gem-c { animation: la-letter-w-playful-gem-c 1.25s both; }
.la-letter-w-playful:hover .la-letter-w-playful__lift, .la-letter-w-playful.la-on .la-letter-w-playful__lift { animation: la-letter-w-playful-lift 1.25s both; }
.la-letter-w-playful:hover .la-letter-w-playful__fx-band, .la-letter-w-playful.la-on .la-letter-w-playful__fx-band { animation: la-letter-w-playful-band-show 1.25s both; }
@keyframes la-letter-w-playful-letter {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.6% { opacity: 0; animation-timing-function: steps(1, end); }
  97.6%, 100% { opacity: 1; }
}
@keyframes la-letter-w-playful-crown {
  0% { opacity: 0; d: path("M3 4L8.03 19.95L12 10.95L15.97 19.95L21 4L15.97 19.95L12 10.95L8.03 19.95Z"); animation-timing-function: steps(1, end); }
  1.6% { opacity: 1; d: path("M3 4L8.03 19.95L12 10.95L15.97 19.95L21 4L15.97 19.95L12 10.95L8.03 19.95Z"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.6% { opacity: 1; d: path("M3.2 8.2L7.8 12.7L12 6.2L16.2 12.7L20.8 8.2L19 19.8L12 19.8L5 19.8Z"); animation-timing-function: linear; }
  78.4% { opacity: 1; d: path("M3.2 8.2L7.8 12.7L12 6.2L16.2 12.7L20.8 8.2L19 19.8L12 19.8L5 19.8Z"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.52% { opacity: 1; d: path("M3 4L8.03 19.95L12 10.95L15.97 19.95L21 4L15.97 19.95L12 10.95L8.03 19.95Z"); animation-timing-function: steps(1, end); }
  97.6%, 100% { opacity: 0; d: path("M3 4L8.03 19.95L12 10.95L15.97 19.95L21 4L15.97 19.95L12 10.95L8.03 19.95Z"); }
}
@keyframes la-letter-w-playful-gem-a {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  20.8% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.4% { opacity: 1; transform: none; animation-timing-function: linear; }
  72% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77.6% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  77.68%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-letter-w-playful-gem-b {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  28% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.6% { opacity: 1; transform: none; animation-timing-function: linear; }
  72% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77.6% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  77.68%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-letter-w-playful-gem-c {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  35.2% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.8% { opacity: 1; transform: none; animation-timing-function: linear; }
  72% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77.6% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  77.68%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-letter-w-playful-lift {
  0% { transform: none; animation-timing-function: linear; }
  44.8% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.4% { transform: translate(0px, -1px); animation-timing-function: linear; }
  64% { transform: translate(0px, -1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.2%, 100% { transform: none; }
}
@keyframes la-letter-w-playful-band-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  24% { opacity: 1; animation-timing-function: steps(1, end); }
  76.8%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-w-playful .la-letter-w-playful__letter, .la-letter-w-playful .la-letter-w-playful__fx-crown, .la-letter-w-playful .la-letter-w-playful__fx-gem-a, .la-letter-w-playful .la-letter-w-playful__fx-gem-b, .la-letter-w-playful .la-letter-w-playful__fx-gem-c, .la-letter-w-playful .la-letter-w-playful__lift, .la-letter-w-playful .la-letter-w-playful__fx-band { animation: none !important; } }
`

export function LetterWPlayfulIcon({ size = 24, animate, className, ...props }: LetterWPlayfulIconProps) {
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
      className={`la-letter-w-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-letter-w-playful-band-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <path className="la-letter-w-playful__fx-band" stroke="#000" strokeWidth={1.5} strokeLinecap="butt" d="M3 17h18" />
        </mask>
      </defs>
      <path className="la-letter-w-playful__letter" d="m21 4-4.794 15.821a.25.25 0 0 1-.471.021l-3.503-8.685a.25.25 0 0 0-.464 0l-3.503 8.685a.25.25 0 0 1-.47-.021L3 4" />
      <g className="la-letter-w-playful__lift">
        <g mask={`url(#la-letter-w-playful-band-${uid})`}>
          <path className="la-letter-w-playful__fx-crown" fill="currentColor" d="M3 4L8.03 19.95L12 10.95L15.97 19.95L21 4L15.97 19.95L12 10.95L8.03 19.95Z" />
        </g>
        <circle className="la-letter-w-playful__fx-gem-a" cx="3" cy="6.2" r="2" fill="currentColor" stroke="none" />
        <circle className="la-letter-w-playful__fx-gem-b" cx="12" cy="4" r="2.3" fill="currentColor" stroke="none" />
        <circle className="la-letter-w-playful__fx-gem-c" cx="21" cy="6.2" r="2" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default LetterWPlayfulIcon
