import { type SVGProps, useId } from 'react'

export interface TriangleExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Warning: the stem of the ! lifts and hammers down on its dot, and at the blow the whole sign lights up solid with the mark in white, twice, like a warning lamp.
// The mark is cut out of the ink with a mask; the original mark is hidden while the sign is lit.
const css = `
.la-triangle-exclamation-point .la-triangle-exclamation-point__fx-lit { opacity: 0; }
.la-triangle-exclamation-point:hover .la-triangle-exclamation-point__stem, .la-triangle-exclamation-point.la-on .la-triangle-exclamation-point__stem { animation: la-triangle-exclamation-point-stem 1s both; }
.la-triangle-exclamation-point:hover .la-triangle-exclamation-point__mark, .la-triangle-exclamation-point.la-on .la-triangle-exclamation-point__mark { animation: la-triangle-exclamation-point-mark 1s both; }
.la-triangle-exclamation-point:hover .la-triangle-exclamation-point__fx-lit, .la-triangle-exclamation-point.la-on .la-triangle-exclamation-point__fx-lit { animation: la-triangle-exclamation-point-lit 1s both; }
@keyframes la-triangle-exclamation-point-stem {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18%, 24% { transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32%, 100% { transform: none; }
}
@keyframes la-triangle-exclamation-point-mark {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  32% { opacity: 0; animation-timing-function: steps(1, end); }
  50% { opacity: 1; animation-timing-function: steps(1, end); }
  62% { opacity: 0; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 1; }
}
@keyframes la-triangle-exclamation-point-lit {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  32% { opacity: 1; animation-timing-function: steps(1, end); }
  50% { opacity: 0; animation-timing-function: steps(1, end); }
  62% { opacity: 1; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-triangle-exclamation-point .la-triangle-exclamation-point__stem, .la-triangle-exclamation-point .la-triangle-exclamation-point__mark, .la-triangle-exclamation-point .la-triangle-exclamation-point__fx-lit { animation: none !important; } }
`

export function TriangleExclamationPointIcon({ size = 24, animate, className, ...props }: TriangleExclamationPointIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const markId = `la-triangle-exclamation-point-mark-${uid}`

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
      className={`la-triangle-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={markId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path d="M12 9v4M12 17h.01" stroke="black" />
        </mask>
      </defs>
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
      <g className="la-triangle-exclamation-point__mark">
        <path className="la-triangle-exclamation-point__stem" d="M12 9v4" />
        <path d="M12 17h.01" />
      </g>
      <g mask={`url(#${markId})`}>
        <path className="la-triangle-exclamation-point__fx-lit" d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default TriangleExclamationPointIcon
