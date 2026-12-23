import type { SVGProps } from 'react'

export interface SquareDashedXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rejected: the X lifts off the page, tilted, and slams back down flat. The dashed box is only loose dashes, so the
// blow knocks every piece of it straight outward at once; they hang a beat, then draw back into the box.
const css = `
.la-square-dashed-x .la-square-dashed-x__x { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-dashed-x:hover .la-square-dashed-x__x, .la-square-dashed-x.la-on .la-square-dashed-x__x { animation: la-square-dashed-x-slam .95s both; }
.la-square-dashed-x:hover .la-square-dashed-x__tl, .la-square-dashed-x.la-on .la-square-dashed-x__tl { animation: la-square-dashed-x-burst-tl .95s both; }
.la-square-dashed-x:hover .la-square-dashed-x__t, .la-square-dashed-x.la-on .la-square-dashed-x__t { animation: la-square-dashed-x-burst-t .95s both; }
.la-square-dashed-x:hover .la-square-dashed-x__tr, .la-square-dashed-x.la-on .la-square-dashed-x__tr { animation: la-square-dashed-x-burst-tr .95s both; }
.la-square-dashed-x:hover .la-square-dashed-x__r, .la-square-dashed-x.la-on .la-square-dashed-x__r { animation: la-square-dashed-x-burst-r .95s both; }
.la-square-dashed-x:hover .la-square-dashed-x__br, .la-square-dashed-x.la-on .la-square-dashed-x__br { animation: la-square-dashed-x-burst-br .95s both; }
.la-square-dashed-x:hover .la-square-dashed-x__b, .la-square-dashed-x.la-on .la-square-dashed-x__b { animation: la-square-dashed-x-burst-b .95s both; }
.la-square-dashed-x:hover .la-square-dashed-x__bl, .la-square-dashed-x.la-on .la-square-dashed-x__bl { animation: la-square-dashed-x-burst-bl .95s both; }
.la-square-dashed-x:hover .la-square-dashed-x__l, .la-square-dashed-x.la-on .la-square-dashed-x__l { animation: la-square-dashed-x-burst-l .95s both; }
@keyframes la-square-dashed-x-slam {
  0% { transform: none; animation-timing-function: ease-in-out; }
  28%, 34% { transform: translate(-.6px, -2px) rotate(-32deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44%, 100% { transform: none; }
}
@keyframes la-square-dashed-x-burst-tl {
  0%, 43% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 56% { transform: translate(-1.5px, -1.5px); animation-timing-function: ease-in-out; }
  84%, 100% { transform: none; }
}
@keyframes la-square-dashed-x-burst-t {
  0%, 43% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 56% { transform: translate(0px, -1.5px); animation-timing-function: ease-in-out; }
  84%, 100% { transform: none; }
}
@keyframes la-square-dashed-x-burst-tr {
  0%, 43% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 56% { transform: translate(1.5px, -1.5px); animation-timing-function: ease-in-out; }
  84%, 100% { transform: none; }
}
@keyframes la-square-dashed-x-burst-r {
  0%, 43% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 56% { transform: translate(1.5px, 0px); animation-timing-function: ease-in-out; }
  84%, 100% { transform: none; }
}
@keyframes la-square-dashed-x-burst-br {
  0%, 43% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 56% { transform: translate(1.5px, 1.5px); animation-timing-function: ease-in-out; }
  84%, 100% { transform: none; }
}
@keyframes la-square-dashed-x-burst-b {
  0%, 43% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 56% { transform: translate(0px, 1.5px); animation-timing-function: ease-in-out; }
  84%, 100% { transform: none; }
}
@keyframes la-square-dashed-x-burst-bl {
  0%, 43% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 56% { transform: translate(-1.5px, 1.5px); animation-timing-function: ease-in-out; }
  84%, 100% { transform: none; }
}
@keyframes la-square-dashed-x-burst-l {
  0%, 43% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 56% { transform: translate(-1.5px, 0px); animation-timing-function: ease-in-out; }
  84%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-dashed-x .la-square-dashed-x__x, .la-square-dashed-x .la-square-dashed-x__tl, .la-square-dashed-x .la-square-dashed-x__t, .la-square-dashed-x .la-square-dashed-x__tr, .la-square-dashed-x .la-square-dashed-x__r, .la-square-dashed-x .la-square-dashed-x__br, .la-square-dashed-x .la-square-dashed-x__b, .la-square-dashed-x .la-square-dashed-x__bl, .la-square-dashed-x .la-square-dashed-x__l { animation: none !important; } }
`

export function SquareDashedXIcon({ size = 24, animate, className, ...props }: SquareDashedXIconProps) {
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
      className={`la-square-dashed-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-square-dashed-x__tl">
        <path d="M5 3a2 2 0 0 0-2 2" />
      </g>
      <g className="la-square-dashed-x__t">
        <path d="M9 3h1" />
        <path d="M14 3h1" />
      </g>
      <g className="la-square-dashed-x__tr">
        <path d="M19 3a2 2 0 0 1 2 2" />
      </g>
      <g className="la-square-dashed-x__r">
        <path d="M21 9v1" />
        <path d="M21 14v1" />
      </g>
      <g className="la-square-dashed-x__br">
        <path d="M21 19a2 2 0 0 1-2 2" />
      </g>
      <g className="la-square-dashed-x__b">
        <path d="M9 21h1" />
        <path d="M14 21h1" />
      </g>
      <g className="la-square-dashed-x__bl">
        <path d="M5 21a2 2 0 0 1-2-2" />
      </g>
      <g className="la-square-dashed-x__l">
        <path d="M3 9v1" />
        <path d="M3 14v1" />
      </g>
      <g className="la-square-dashed-x__x">
        <path d="m9 9 6 6" />
        <path d="m9 15 6-6" />
      </g>
    </svg>
  )
}

export default SquareDashedXIcon
