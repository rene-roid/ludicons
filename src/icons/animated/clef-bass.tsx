import type { SVGProps } from 'react'

export interface ClefBassIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Bass thumps: the clef rocks back on its tail and thumps forward, and the thump knocks its two dots away, twice on the beat.
const css = `
.la-clef-bass .la-clef-bass__body { transform-box: view-box; transform-origin: 5px 19px; }
.la-clef-bass:hover .la-clef-bass__body, .la-clef-bass.la-on .la-clef-bass__body { animation: la-clef-bass-thump 1.1s both; }
.la-clef-bass:hover .la-clef-bass__dots, .la-clef-bass.la-on .la-clef-bass__dots { animation: la-clef-bass-knocked 1.1s both; }
@keyframes la-clef-bass-thump {
  0% { transform: none; animation-timing-function: cubic-bezier(.45,0,.3,1); }
  18%, 22% { transform: rotate(-13deg); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  32%, 37% { transform: rotate(11deg); animation-timing-function: cubic-bezier(.45,0,.3,1); }
  52%, 55% { transform: rotate(-13deg); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  65%, 72% { transform: rotate(11deg); animation-timing-function: ease-out; }
  100% { transform: none; }
}
@keyframes la-clef-bass-knocked {
  0%, 30% { transform: none; animation-timing-function: cubic-bezier(.2,.7,.3,1); }
  38%, 41% { transform: translateX(3.6px); animation-timing-function: ease-in-out; }
  54%, 63% { transform: none; animation-timing-function: cubic-bezier(.2,.7,.3,1); }
  71%, 76% { transform: translateX(3.6px); animation-timing-function: ease-out; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-clef-bass .la-clef-bass__body, .la-clef-bass .la-clef-bass__dots { animation: none !important; } }
`

export function ClefBassIcon({ size = 24, animate, className, ...props }: ClefBassIconProps) {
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
      className={`la-clef-bass${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-clef-bass__dots">
        <path d="M19 11h.01" />
        <path d="M19 6h.01" />
      </g>
      <g className="la-clef-bass__body">
        <path d="M5 8c0-4 4-4 4-4 6 0 6 6 6 6 0 7-10 11-10 11" />
        <circle cx="7" cy="8" r="2" />
      </g>
    </svg>
  )
}

export default ClefBassIcon
