import type { SVGProps } from 'react'

export interface HeadphonesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Bopping to a beat: the headphones rock over to one side and that cup thumps with the bass, then over to the
// other side where the other cup thumps, and roll back upright.
const css = `
.la-headphones .la-headphones__bop { transform-box: view-box; transform-origin: 12px 12px; }
.la-headphones .la-headphones__fx-band, .la-headphones .la-headphones__fx-cup-l, .la-headphones .la-headphones__fx-cup-r { opacity: 0; }
.la-headphones .la-headphones__fx-big-l { opacity: 0; transform-box: view-box; transform-origin: 3px 17.5px; }
.la-headphones .la-headphones__fx-big-r { opacity: 0; transform-box: view-box; transform-origin: 21px 17.5px; }
.la-headphones:hover .la-headphones__bop, .la-headphones.la-on .la-headphones__bop { animation: la-headphones-bop 1.1s both; }
.la-headphones:hover .la-headphones__whole, .la-headphones.la-on .la-headphones__whole { animation: la-headphones-whole 1.1s steps(1, end) both; }
.la-headphones:hover .la-headphones__fx-band, .la-headphones.la-on .la-headphones__fx-band { animation: la-headphones-band 1.1s steps(1, end) both; }
.la-headphones:hover .la-headphones__fx-cup-l, .la-headphones.la-on .la-headphones__fx-cup-l { animation: la-headphones-cup-l 1.1s steps(1, end) both; }
.la-headphones:hover .la-headphones__fx-cup-r, .la-headphones.la-on .la-headphones__fx-cup-r { animation: la-headphones-cup-r 1.1s steps(1, end) both; }
.la-headphones:hover .la-headphones__fx-big-l, .la-headphones.la-on .la-headphones__fx-big-l { animation: la-headphones-thump-l 1.1s both; }
.la-headphones:hover .la-headphones__fx-big-r, .la-headphones.la-on .la-headphones__fx-big-r { animation: la-headphones-thump-r 1.1s both; }
@keyframes la-headphones-bop {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  20%, 28% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  50%, 58% { transform: rotate(12deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-headphones-whole {
  0% { opacity: 1; }
  8%, 91.9% { opacity: 0; }
  92%, 100% { opacity: 1; }
}
@keyframes la-headphones-band {
  0% { opacity: 0; }
  8%, 91.9% { opacity: 1; }
  92%, 100% { opacity: 0; }
}
@keyframes la-headphones-cup-l {
  0% { opacity: 0; }
  8%, 12.9% { opacity: 1; }
  13%, 37.9% { opacity: 0; }
  38%, 91.9% { opacity: 1; }
  92%, 100% { opacity: 0; }
}
@keyframes la-headphones-cup-r {
  0% { opacity: 0; }
  8%, 42.9% { opacity: 1; }
  43%, 67.9% { opacity: 0; }
  68%, 91.9% { opacity: 1; }
  92%, 100% { opacity: 0; }
}
@keyframes la-headphones-thump-l {
  0%, 12.9% { opacity: 0; transform: scale(.86, .9); animation-timing-function: steps(1, end); }
  13% { opacity: 1; transform: scale(.86, .9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 28% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  37.9% { opacity: 1; transform: scale(.86, .9); animation-timing-function: steps(1, end); }
  38%, 100% { opacity: 0; transform: scale(.86, .9); }
}
@keyframes la-headphones-thump-r {
  0%, 42.9% { opacity: 0; transform: scale(.86, .9); animation-timing-function: steps(1, end); }
  43% { opacity: 1; transform: scale(.86, .9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 58% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  67.9% { opacity: 1; transform: scale(.86, .9); animation-timing-function: steps(1, end); }
  68%, 100% { opacity: 0; transform: scale(.86, .9); }
}
@media (prefers-reduced-motion: reduce) { .la-headphones .la-headphones__bop, .la-headphones .la-headphones__whole, .la-headphones .la-headphones__fx-band, .la-headphones .la-headphones__fx-cup-l, .la-headphones .la-headphones__fx-cup-r, .la-headphones .la-headphones__fx-big-l, .la-headphones .la-headphones__fx-big-r { animation: none !important; } }
`

export function HeadphonesIcon({ size = 24, animate, className, ...props }: HeadphonesIconProps) {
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
      className={`la-headphones${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-headphones__bop">
        <path className="la-headphones__whole" d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
        {/* the same outline in pieces, so each cup can swell on its own beat */}
        <path className="la-headphones__fx-band" d="M3 17v-5a9 9 0 0 1 18 0v5" />
        <path className="la-headphones__fx-cup-l" d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <path className="la-headphones__fx-cup-r" d="M21 14h-3a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2z" />
        <path className="la-headphones__fx-big-l" d="M3 13h4.5a2.5 2.5 0 0 1 2.5 2.5v4a2.5 2.5 0 0 1-2.5 2.5h-2a2.5 2.5 0 0 1-2.5-2.5z" />
        <path className="la-headphones__fx-big-r" d="M21 13h-4.5a2.5 2.5 0 0 0-2.5 2.5v4a2.5 2.5 0 0 0 2.5 2.5h2a2.5 2.5 0 0 0 2.5-2.5z" />
      </g>
    </svg>
  )
}

export default HeadphonesIcon
