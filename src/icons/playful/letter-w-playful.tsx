import { type SVGProps, useId } from 'react'

export interface LetterWPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// W is for winner: the W's two points are pulled up and spread into a base, and it is a solid gold crown; a jewel
// pops onto each of its three tips, it is held up high, and then it is a W again.
const css = `
.la-letter-w-playful .la-letter-w-playful__fx-gem-a { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-letter-w-playful .la-letter-w-playful__fx-gem-b { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-letter-w-playful .la-letter-w-playful__fx-gem-c { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-letter-w-playful .la-letter-w-playful__fx-band { opacity: 0; }
.la-letter-w-playful .la-letter-w-playful__fx-crown0, .la-letter-w-playful .la-letter-w-playful__fx-crown1, .la-letter-w-playful .la-letter-w-playful__fx-crown2, .la-letter-w-playful .la-letter-w-playful__fx-crown3, .la-letter-w-playful .la-letter-w-playful__fx-crown4, .la-letter-w-playful .la-letter-w-playful__fx-crown5, .la-letter-w-playful .la-letter-w-playful__fx-crown6, .la-letter-w-playful .la-letter-w-playful__fx-crown7, .la-letter-w-playful .la-letter-w-playful__fx-crown8, .la-letter-w-playful .la-letter-w-playful__fx-crown9, .la-letter-w-playful .la-letter-w-playful__fx-crown10 { opacity: 0; }
.la-letter-w-playful:hover .la-letter-w-playful__letter, .la-letter-w-playful.la-on .la-letter-w-playful__letter { animation: la-letter-w-playful-letter 1.25s both; }
.la-letter-w-playful:hover .la-letter-w-playful__fx-gem-a, .la-letter-w-playful.la-on .la-letter-w-playful__fx-gem-a { animation: la-letter-w-playful-gem-a 1.25s both; }
.la-letter-w-playful:hover .la-letter-w-playful__fx-gem-b, .la-letter-w-playful.la-on .la-letter-w-playful__fx-gem-b { animation: la-letter-w-playful-gem-b 1.25s both; }
.la-letter-w-playful:hover .la-letter-w-playful__fx-gem-c, .la-letter-w-playful.la-on .la-letter-w-playful__fx-gem-c { animation: la-letter-w-playful-gem-c 1.25s both; }
.la-letter-w-playful:hover .la-letter-w-playful__lift, .la-letter-w-playful.la-on .la-letter-w-playful__lift { animation: la-letter-w-playful-lift 1.25s both; }
.la-letter-w-playful:hover .la-letter-w-playful__fx-band, .la-letter-w-playful.la-on .la-letter-w-playful__fx-band { animation: la-letter-w-playful-band-show 1.25s both; }
.la-letter-w-playful:hover .la-letter-w-playful__fx-crown0, .la-letter-w-playful.la-on .la-letter-w-playful__fx-crown0 { animation: la-letter-w-playful-crown0 1.25s steps(1, end) both; }
.la-letter-w-playful:hover .la-letter-w-playful__fx-crown1, .la-letter-w-playful.la-on .la-letter-w-playful__fx-crown1 { animation: la-letter-w-playful-crown1 1.25s steps(1, end) both; }
.la-letter-w-playful:hover .la-letter-w-playful__fx-crown2, .la-letter-w-playful.la-on .la-letter-w-playful__fx-crown2 { animation: la-letter-w-playful-crown2 1.25s steps(1, end) both; }
.la-letter-w-playful:hover .la-letter-w-playful__fx-crown3, .la-letter-w-playful.la-on .la-letter-w-playful__fx-crown3 { animation: la-letter-w-playful-crown3 1.25s steps(1, end) both; }
.la-letter-w-playful:hover .la-letter-w-playful__fx-crown4, .la-letter-w-playful.la-on .la-letter-w-playful__fx-crown4 { animation: la-letter-w-playful-crown4 1.25s steps(1, end) both; }
.la-letter-w-playful:hover .la-letter-w-playful__fx-crown5, .la-letter-w-playful.la-on .la-letter-w-playful__fx-crown5 { animation: la-letter-w-playful-crown5 1.25s steps(1, end) both; }
.la-letter-w-playful:hover .la-letter-w-playful__fx-crown6, .la-letter-w-playful.la-on .la-letter-w-playful__fx-crown6 { animation: la-letter-w-playful-crown6 1.25s steps(1, end) both; }
.la-letter-w-playful:hover .la-letter-w-playful__fx-crown7, .la-letter-w-playful.la-on .la-letter-w-playful__fx-crown7 { animation: la-letter-w-playful-crown7 1.25s steps(1, end) both; }
.la-letter-w-playful:hover .la-letter-w-playful__fx-crown8, .la-letter-w-playful.la-on .la-letter-w-playful__fx-crown8 { animation: la-letter-w-playful-crown8 1.25s steps(1, end) both; }
.la-letter-w-playful:hover .la-letter-w-playful__fx-crown9, .la-letter-w-playful.la-on .la-letter-w-playful__fx-crown9 { animation: la-letter-w-playful-crown9 1.25s steps(1, end) both; }
.la-letter-w-playful:hover .la-letter-w-playful__fx-crown10, .la-letter-w-playful.la-on .la-letter-w-playful__fx-crown10 { animation: la-letter-w-playful-crown10 1.25s steps(1, end) both; }
@keyframes la-letter-w-playful-letter {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.6% { opacity: 0; animation-timing-function: steps(1, end); }
  97.6%, 100% { opacity: 1; }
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
@keyframes la-letter-w-playful-crown0 {
  0% { opacity: 0; }
  1.6% { opacity: 1; }
  4.28% { opacity: 0; }
  92.3% { opacity: 1; }
  97.6% { opacity: 0; }
}
@keyframes la-letter-w-playful-crown1 {
  0% { opacity: 0; }
  4.28% { opacity: 1; }
  5.8% { opacity: 0; }
  89.3% { opacity: 1; }
  92.3% { opacity: 0; }
}
@keyframes la-letter-w-playful-crown2 {
  0% { opacity: 0; }
  5.8% { opacity: 1; }
  6.72% { opacity: 0; }
  87.6% { opacity: 1; }
  89.3% { opacity: 0; }
}
@keyframes la-letter-w-playful-crown3 {
  0% { opacity: 0; }
  6.72% { opacity: 1; }
  7.48% { opacity: 0; }
  86.42% { opacity: 1; }
  87.6% { opacity: 0; }
}
@keyframes la-letter-w-playful-crown4 {
  0% { opacity: 0; }
  7.48% { opacity: 1; }
  8.22% { opacity: 0; }
  85.5% { opacity: 1; }
  86.42% { opacity: 0; }
}
@keyframes la-letter-w-playful-crown5 {
  0% { opacity: 0; }
  8.22% { opacity: 1; }
  9.02% { opacity: 0; }
  84.74% { opacity: 1; }
  85.5% { opacity: 0; }
}
@keyframes la-letter-w-playful-crown6 {
  0% { opacity: 0; }
  9.02% { opacity: 1; }
  9.98% { opacity: 0; }
  84.02% { opacity: 1; }
  84.74% { opacity: 0; }
}
@keyframes la-letter-w-playful-crown7 {
  0% { opacity: 0; }
  9.98% { opacity: 1; }
  11.22% { opacity: 0; }
  83.3% { opacity: 1; }
  84.02% { opacity: 0; }
}
@keyframes la-letter-w-playful-crown8 {
  0% { opacity: 0; }
  11.22% { opacity: 1; }
  13% { opacity: 0; }
  82.4% { opacity: 1; }
  83.3% { opacity: 0; }
}
@keyframes la-letter-w-playful-crown9 {
  0% { opacity: 0; }
  13% { opacity: 1; }
  16.14% { opacity: 0; }
  80.96% { opacity: 1; }
  82.4% { opacity: 0; }
}
@keyframes la-letter-w-playful-crown10 {
  0% { opacity: 0; }
  16.14% { opacity: 1; }
  80.96% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-w-playful .la-letter-w-playful__letter, .la-letter-w-playful .la-letter-w-playful__fx-gem-a, .la-letter-w-playful .la-letter-w-playful__fx-gem-b, .la-letter-w-playful .la-letter-w-playful__fx-gem-c, .la-letter-w-playful .la-letter-w-playful__lift, .la-letter-w-playful .la-letter-w-playful__fx-band, .la-letter-w-playful .la-letter-w-playful__fx-crown0, .la-letter-w-playful .la-letter-w-playful__fx-crown1, .la-letter-w-playful .la-letter-w-playful__fx-crown2, .la-letter-w-playful .la-letter-w-playful__fx-crown3, .la-letter-w-playful .la-letter-w-playful__fx-crown4, .la-letter-w-playful .la-letter-w-playful__fx-crown5, .la-letter-w-playful .la-letter-w-playful__fx-crown6, .la-letter-w-playful .la-letter-w-playful__fx-crown7, .la-letter-w-playful .la-letter-w-playful__fx-crown8, .la-letter-w-playful .la-letter-w-playful__fx-crown9, .la-letter-w-playful .la-letter-w-playful__fx-crown10 { animation: none !important; } }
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
          <g fill="currentColor">
            <path className="la-letter-w-playful__fx-crown0" d="M3 4L8.03 19.95L12 10.95L15.97 19.95L21 4L15.97 19.95L12 10.95L8.03 19.95Z" />
            <path className="la-letter-w-playful__fx-crown1" d="M3.02 4.42L8.01 19.22L12 10.47L15.99 19.22L20.98 4.42L16.27 19.93L12 11.83L7.73 19.93Z" />
            <path className="la-letter-w-playful__fx-crown2" d="M3.04 4.84L7.98 18.5L12 10L16.02 18.5L20.96 4.84L16.58 19.92L12 12.72L7.42 19.92Z" />
            <path className="la-letter-w-playful__fx-crown3" d="M3.06 5.26L7.96 17.77L12 9.53L16.04 17.77L20.94 5.26L16.88 19.91L12 13.61L7.12 19.91Z" />
            <path className="la-letter-w-playful__fx-crown4" d="M3.08 5.68L7.94 17.05L12 9.05L16.06 17.05L20.92 5.68L17.18 19.89L12 14.49L6.82 19.89Z" />
            <path className="la-letter-w-playful__fx-crown5" d="M3.1 6.1L7.91 16.32L12 8.57L16.09 16.32L20.9 6.1L17.48 19.88L12 15.38L6.51 19.88Z" />
            <path className="la-letter-w-playful__fx-crown6" d="M3.12 6.52L7.89 15.6L12 8.1L16.11 15.6L20.88 6.52L17.79 19.86L12 16.26L6.21 19.86Z" />
            <path className="la-letter-w-playful__fx-crown7" d="M3.14 6.94L7.87 14.88L12 7.63L16.13 14.88L20.86 6.94L18.09 19.84L12 17.14L5.91 19.84Z" />
            <path className="la-letter-w-playful__fx-crown8" d="M3.16 7.36L7.85 14.15L12 7.15L16.15 14.15L20.84 7.36L18.39 19.83L12 18.03L5.61 19.83Z" />
            <path className="la-letter-w-playful__fx-crown9" d="M3.18 7.78L7.82 13.42L12 6.67L16.18 13.42L20.82 7.78L18.7 19.82L12 18.91L5.3 19.82Z" />
            <path className="la-letter-w-playful__fx-crown10" d="M3.2 8.2L7.8 12.7L12 6.2L16.2 12.7L20.8 8.2L19 19.8L12 19.8L5 19.8Z" />
          </g>
        </g>
        <circle className="la-letter-w-playful__fx-gem-a" cx="3" cy="6.2" r="2" fill="currentColor" stroke="none" />
        <circle className="la-letter-w-playful__fx-gem-b" cx="12" cy="4" r="2.3" fill="currentColor" stroke="none" />
        <circle className="la-letter-w-playful__fx-gem-c" cx="21" cy="6.2" r="2" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default LetterWPlayfulIcon
