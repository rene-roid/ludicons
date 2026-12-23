import { useId, type SVGProps } from 'react'

export interface CandyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Unwrapped: both twisted ends untwist and slip off, the bare sweet rolls over solid and shiny with its stripes,
// then the wrapper ends twist shut around it again.
const css = `
.la-candy .la-candy__end-1 { transform-box: view-box; transform-origin: 16.5px 7.5px; }
.la-candy .la-candy__end-2 { transform-box: view-box; transform-origin: 7.5px 16.5px; }
.la-candy .la-candy__fx-sweet { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-candy .la-candy__fx-ink { opacity: 0; }
.la-candy:hover :is(.la-candy__end-1, .la-candy__end-2), .la-candy.la-on :is(.la-candy__end-1, .la-candy__end-2) { animation: la-candy-untwist 1.15s both; }
.la-candy:hover .la-candy__stripes, .la-candy.la-on .la-candy__stripes { animation: la-candy-stripes 1.15s both; }
.la-candy:hover .la-candy__fx-sweet, .la-candy.la-on .la-candy__fx-sweet { animation: la-candy-roll 1.15s both; }
.la-candy:hover .la-candy__fx-ink, .la-candy.la-on .la-candy__fx-ink { animation: la-candy-ink 1.15s both; }
@keyframes la-candy-untwist {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16% { opacity: 1; transform: rotate(-70deg) scale(.4); animation-timing-function: steps(1, end); }
  16.1% { opacity: 0; transform: rotate(70deg) scale(.4); animation-timing-function: steps(1, end); }
  58% { opacity: 1; transform: rotate(70deg) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-candy-stripes {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  14% { opacity: 0; animation-timing-function: steps(1, end); }
  76% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-candy-roll {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  14% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  60% { opacity: 1; transform: rotate(180deg); animation-timing-function: linear; }
  76% { opacity: 1; transform: rotate(180deg); animation-timing-function: steps(1, end); }
  76.1% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-candy-ink {
  0%, 99.9% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-candy .la-candy__end-1, .la-candy .la-candy__end-2, .la-candy .la-candy__stripes, .la-candy .la-candy__fx-sweet, .la-candy .la-candy__fx-ink { animation: none !important; } }
`

export function CandyIcon({ size = 24, animate, className, ...props }: CandyIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const maskId = `la-candy-mask-${uid}`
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
      className={`la-candy${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path d="M10 8.6v7.7M14 7.7v7.7" stroke="#000" />
        </mask>
      </defs>
      <g className="la-candy__stripes">
        <path d="M10 7v10.9" />
        <path d="M14 6.1V17" />
      </g>
      <path className="la-candy__end-1" d="M16 7V3a1 1 0 0 1 1.707-.707 2.5 2.5 0 0 0 2.152.717 1 1 0 0 1 1.131 1.131 2.5 2.5 0 0 0 .717 2.152A1 1 0 0 1 21 8h-4" />
      <path d="M16.536 7.465a5 5 0 0 0-7.072 0l-2 2a5 5 0 0 0 0 7.07 5 5 0 0 0 7.072 0l2-2a5 5 0 0 0 0-7.07" />
      <path className="la-candy__end-2" d="M8 17v4a1 1 0 0 1-1.707.707 2.5 2.5 0 0 0-2.152-.717 1 1 0 0 1-1.131-1.131 2.5 2.5 0 0 0-.717-2.152A1 1 0 0 1 3 16h4" />
      {/* the bare sweet: solid, with the stripes cut out of it */}
      <g className="la-candy__fx-sweet">
        <path className="la-candy__fx-ink" d="M16.536 7.465a5 5 0 0 0-7.072 0l-2 2a5 5 0 0 0 0 7.07 5 5 0 0 0 7.072 0l2-2a5 5 0 0 0 0-7.07" fill="currentColor" mask={`url(#${maskId})`} />
      </g>
    </svg>
  )
}

export default CandyIcon
