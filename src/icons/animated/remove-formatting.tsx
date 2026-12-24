import { useId, type SVGProps } from 'react'

export interface RemoveFormattingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Clear formatting: with the x out of the way the T dresses up, first bold, then highlighted from edge to edge; then the x slams
// back in and the blast from where it lands blows the bold and the highlight away, and the T is plain again.
const css = `
.la-remove-formatting { overflow: visible; }
.la-remove-formatting .la-remove-formatting__x { transform-box: view-box; transform-origin: 17.5px 17.5px; }
.la-remove-formatting .la-remove-formatting__fx-styled, .la-remove-formatting .la-remove-formatting__fx-cleared { opacity: 0; }
.la-remove-formatting .la-remove-formatting__blast { transform-box: view-box; transform-origin: 17.5px 17.5px; transform: scale(0); }
.la-remove-formatting:hover .la-remove-formatting__x, .la-remove-formatting.la-on .la-remove-formatting__x { animation: la-remove-formatting-x 1.08s both, la-remove-formatting-x-ink 1.08s steps(1, end) both; }
.la-remove-formatting:hover .la-remove-formatting__plain, .la-remove-formatting.la-on .la-remove-formatting__plain { animation: la-remove-formatting-plain 1.08s steps(1, end) both; }
.la-remove-formatting:hover .la-remove-formatting__fx-cleared, .la-remove-formatting.la-on .la-remove-formatting__fx-cleared { animation: la-remove-formatting-cleared 1.08s steps(1, end) both; }
.la-remove-formatting:hover .la-remove-formatting__fx-styled, .la-remove-formatting.la-on .la-remove-formatting__fx-styled { animation: la-remove-formatting-styled 1.08s steps(1, end) both; }
.la-remove-formatting:hover .la-remove-formatting__fx-styled-t, .la-remove-formatting.la-on .la-remove-formatting__fx-styled-t { animation: la-remove-formatting-bold 1.08s both; }
.la-remove-formatting:hover .la-remove-formatting__marker, .la-remove-formatting.la-on .la-remove-formatting__marker { animation: la-remove-formatting-marker 1.08s both; }
.la-remove-formatting:hover .la-remove-formatting__blast, .la-remove-formatting.la-on .la-remove-formatting__blast { animation: la-remove-formatting-blast 1.08s both; }
.la-remove-formatting:hover .la-remove-formatting__jolt, .la-remove-formatting.la-on .la-remove-formatting__jolt { animation: la-remove-formatting-jolt 1.08s both; }
@keyframes la-remove-formatting-x {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  12.04% { transform: translate(6px, 6px) rotate(45deg); }
  61.11% { transform: translate(6px, 6px) rotate(45deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70.37% { transform: none; }
  100% { transform: none; }
}
@keyframes la-remove-formatting-x-ink {
  0% { opacity: 1; }
  12.04% { opacity: 0; }
  61.11%, 100% { opacity: 1; }
}
@keyframes la-remove-formatting-plain {
  0% { opacity: 1; }
  10.19% { opacity: 0; }
  85.19%, 100% { opacity: 1; }
}
@keyframes la-remove-formatting-cleared {
  0% { opacity: 0; }
  70.37% { opacity: 1; }
  85.19%, 100% { opacity: 0; }
}
@keyframes la-remove-formatting-styled {
  0% { opacity: 0; }
  10.19% { opacity: 1; }
  85.19%, 100% { opacity: 0; }
}
@keyframes la-remove-formatting-bold {
  0%, 11.11% { stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.52% { stroke-width: 4; }
  100% { stroke-width: 4; }
}
@keyframes la-remove-formatting-marker {
  0%, 34.26% { transform: translateX(-24px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  46.3% { transform: none; }
  100% { transform: none; }
}
@keyframes la-remove-formatting-blast {
  0%, 70.37% { transform: scale(0); animation-timing-function: steps(1, end); }
  70.46% { transform: scale(.2); animation-timing-function: ease-out; }
  85.19% { transform: scale(1); }
  100% { transform: scale(1); }
}
@keyframes la-remove-formatting-jolt {
  0%, 70.37% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  75% { transform: translate(-1.2px, -1.2px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90.74% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-remove-formatting .la-remove-formatting__x, .la-remove-formatting .la-remove-formatting__plain, .la-remove-formatting .la-remove-formatting__fx-cleared, .la-remove-formatting .la-remove-formatting__fx-styled, .la-remove-formatting .la-remove-formatting__fx-styled-t, .la-remove-formatting .la-remove-formatting__marker, .la-remove-formatting .la-remove-formatting__blast, .la-remove-formatting .la-remove-formatting__jolt { animation: none !important; } }
`

export function RemoveFormattingIcon({ size = 24, animate, className, ...props }: RemoveFormattingIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const inkId = `la-remove-formatting-ink-${uid}`
  const markId = `la-remove-formatting-mark-${uid}`
  const blownId = `la-remove-formatting-blown-${uid}`
  const clearId = `la-remove-formatting-clear-${uid}`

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
      className={`la-remove-formatting${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={inkId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <rect className="la-remove-formatting__marker" width="24" height="24" fill="black" stroke="none" />
        </mask>
        <mask id={markId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect className="la-remove-formatting__marker" width="24" height="24" fill="white" stroke="none" />
          <path stroke="black" strokeWidth={3.4} d="M5 8V5.5h14V8M6 19h5M12.7 6 8.76 19" />
        </mask>
        <mask id={blownId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <circle className="la-remove-formatting__blast" cx="17.5" cy="17.5" r="27" fill="black" stroke="none" />
        </mask>
        <mask id={clearId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle className="la-remove-formatting__blast" cx="17.5" cy="17.5" r="25.5" fill="white" stroke="none" />
        </mask>
      </defs>
      <g className="la-remove-formatting__jolt">
        <g className="la-remove-formatting__plain">
          <path d="M4 7V4h16v3" />
          <path d="M5 20h6" />
          <path d="M13 4 8 20" />
        </g>
      </g>
      <g mask={`url(#${clearId})`}>
        <path className="la-remove-formatting__fx-cleared" d="M4 7V4h16v3M5 20h6M13 4 8 20" />
      </g>
      <g mask={`url(#${blownId})`}>
        <g className="la-remove-formatting__fx-styled">
          <g mask={`url(#${inkId})`}>
            <path className="la-remove-formatting__fx-styled-t" d="M4 7V4h16v3M5 20h6M13 4 8 20" />
          </g>
          <g mask={`url(#${markId})`}>
            <rect className="la-remove-formatting__fx-styled-mark" x=".8" y=".8" width="22.4" height="22.4" rx="3" fill="currentColor" stroke="none" />
          </g>
        </g>
      </g>
      <g className="la-remove-formatting__x">
        <path d="m15 15 5 5" />
        <path d="m20 15-5 5" />
      </g>
    </svg>
  )
}

export default RemoveFormattingIcon
