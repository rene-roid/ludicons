import type { SVGProps } from 'react'

export interface LetterHPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// H is for house: the crossbar drops to the ground and is the floor, the posts duck to make two walls, a roof lands
// on top of them with a thud, a chimney pops up and the front door goes in; then it is taken down to an H again.
const css = `
.la-letter-h-playful { overflow: visible; }
.la-letter-h-playful .la-letter-h-playful__fx-roof { opacity: 0; }
.la-letter-h-playful .la-letter-h-playful__fx-door { opacity: 0; transform-box: view-box; transform-origin: 12px 20px; }
.la-letter-h-playful .la-letter-h-playful__fx-stack { opacity: 0; }
.la-letter-h-playful:hover .la-letter-h-playful__bar, .la-letter-h-playful.la-on .la-letter-h-playful__bar { animation: la-letter-h-playful-floor 1.25s both; }
.la-letter-h-playful:hover .la-letter-h-playful__posts, .la-letter-h-playful.la-on .la-letter-h-playful__posts { animation: la-letter-h-playful-walls 1.25s both; }
.la-letter-h-playful:hover .la-letter-h-playful__post-r, .la-letter-h-playful.la-on .la-letter-h-playful__post-r { animation: la-letter-h-playful-wall-r 1.25s both; }
.la-letter-h-playful:hover .la-letter-h-playful__fx-roof, .la-letter-h-playful.la-on .la-letter-h-playful__fx-roof { animation: la-letter-h-playful-roof 1.25s both; }
.la-letter-h-playful:hover .la-letter-h-playful__fx-door, .la-letter-h-playful.la-on .la-letter-h-playful__fx-door { animation: la-letter-h-playful-door 1.25s both; }
.la-letter-h-playful:hover .la-letter-h-playful__fx-stack, .la-letter-h-playful.la-on .la-letter-h-playful__fx-stack { animation: la-letter-h-playful-stack-show 1.25s both; }
.la-letter-h-playful:hover .la-letter-h-playful__chimney, .la-letter-h-playful.la-on .la-letter-h-playful__chimney { animation: la-letter-h-playful-chimney 1.25s both; }
@keyframes la-letter-h-playful-floor {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.6% { transform: translate(0px, 8px); animation-timing-function: linear; }
  84% { transform: translate(0px, 8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.6%, 100% { transform: none; }
}
@keyframes la-letter-h-playful-walls {
  0% { d: path("M6 20V4"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.6% { d: path("M6 20V11"); animation-timing-function: linear; }
  81.6% { d: path("M6 20V11"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.8%, 100% { d: path("M6 20V4"); }
}
@keyframes la-letter-h-playful-wall-r {
  0% { d: path("M18 20V4"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.6% { d: path("M18 20V11"); animation-timing-function: linear; }
  81.6% { d: path("M18 20V11"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.8%, 100% { d: path("M18 20V4"); }
}
@keyframes la-letter-h-playful-roof {
  0% { opacity: 0; transform: translate(0px, -13px); animation-timing-function: steps(1, end); }
  12% { opacity: 1; transform: translate(0px, -13px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28.8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32% { opacity: 1; transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.6% { opacity: 1; transform: none; animation-timing-function: linear; }
  72.8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.2% { opacity: 1; transform: translate(0px, -14px); animation-timing-function: steps(1, end); }
  83.28%, 100% { opacity: 0; transform: translate(0px, -14px); }
}
@keyframes la-letter-h-playful-door {
  0% { opacity: 0; transform: scaleY(.1); animation-timing-function: steps(1, end); }
  40% { opacity: 1; transform: scaleY(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.6% { opacity: 1; transform: scaleY(1); animation-timing-function: linear; }
  76.8% { opacity: 1; transform: scaleY(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82.4% { opacity: 1; transform: scaleY(.1); animation-timing-function: steps(1, end); }
  82.48%, 100% { opacity: 0; transform: scaleY(.1); }
}
@keyframes la-letter-h-playful-stack-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  34.4% { opacity: 1; animation-timing-function: steps(1, end); }
  74.4%, 100% { opacity: 0; }
}
@keyframes la-letter-h-playful-chimney {
  0% { transform: translate(0px, 6px); animation-timing-function: linear; }
  34.4% { transform: translate(0px, 6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.8% { transform: none; animation-timing-function: linear; }
  69.6% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74.4% { transform: translate(0px, 6px); animation-timing-function: steps(1, end); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-h-playful .la-letter-h-playful__bar, .la-letter-h-playful .la-letter-h-playful__posts, .la-letter-h-playful .la-letter-h-playful__post-r, .la-letter-h-playful .la-letter-h-playful__fx-roof, .la-letter-h-playful .la-letter-h-playful__fx-door, .la-letter-h-playful .la-letter-h-playful__fx-stack, .la-letter-h-playful .la-letter-h-playful__chimney { animation: none !important; } }
`

export function LetterHPlayfulIcon({ size = 24, animate, className, ...props }: LetterHPlayfulIconProps) {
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
      className={`la-letter-h-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-h-playful__post-r" d="M18 20V4" />
      <path className="la-letter-h-playful__bar" d="M6 12h12" />
      <path className="la-letter-h-playful__posts" d="M6 20V4" />
      <g className="la-letter-h-playful__fx-roof">
        <g className="la-letter-h-playful__chimney">
          <path className="la-letter-h-playful__fx-stack" fill="currentColor" stroke="none" d="M16 3h3.5v6L16 6z" />
        </g>
        <path className="la-letter-h-playful__fx-roof-bit" fill="currentColor" d="M3 11 12 3l9 8z" />
      </g>
      <path className="la-letter-h-playful__fx-door" fill="currentColor" stroke="none" d="M10 20v-5a.8.8 0 0 1 .8-.8h2.4a.8.8 0 0 1 .8.8v5z" />
    </svg>
  )
}

export default LetterHPlayfulIcon
