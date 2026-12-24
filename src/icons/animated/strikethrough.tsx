import { type SVGProps, useId } from 'react'

export interface StrikethroughIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Formatting text, like italic: a selection is swept across the struck S, which shows through it as a cut-out; the
// strike is taken off and the S closes up into a plain letter, then the strike is applied again, shot clean through
// it, and the selection runs off. Two masks invert the ink: one cuts the letter out of the block, one the block out
// of the letter.
const css = `
.la-strikethrough .la-strikethrough__fx-block { transform-box: view-box; transform-origin: 1px 12px; opacity: 0; }
.la-strikethrough .la-strikethrough__fx-select { opacity: 0; }
.la-strikethrough .la-strikethrough__fx-spine { opacity: 0; }
.la-strikethrough:hover .la-strikethrough__fx-block, .la-strikethrough.la-on .la-strikethrough__fx-block { animation: la-strikethrough-select 1.15s both; }
.la-strikethrough:hover .la-strikethrough__fx-select, .la-strikethrough.la-on .la-strikethrough__fx-select { animation: la-strikethrough-show 1.15s step-end both; }
.la-strikethrough:hover .la-strikethrough__fx-spine, .la-strikethrough.la-on .la-strikethrough__fx-spine { animation: la-strikethrough-spine 1.15s step-end both; }
.la-strikethrough:hover .la-strikethrough__line, .la-strikethrough.la-on .la-strikethrough__line { animation: la-strikethrough-line 1.15s both; }
@keyframes la-strikethrough-select {
  0% { opacity: 1; transform: scaleX(0); }
  3.04% { opacity: 1; transform: scaleX(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  23.91% { opacity: 1; transform: none; animation-timing-function: linear; }
  73.91% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  91.3%, 100% { opacity: 1; transform: translateX(22px) scaleX(0); }
}
@keyframes la-strikethrough-show {
  0% { opacity: 1; }
  92.17%, 100% { opacity: 0; }
}
@keyframes la-strikethrough-spine {
  0% { opacity: 0; }
  32.17% { opacity: 1; }
  56.52%, 100% { opacity: 0; }
}
@keyframes la-strikethrough-line {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  25.22% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  35.65% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: step-end; }
  35.74% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: step-end; }
  52.17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  60%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-strikethrough .la-strikethrough__fx-block, .la-strikethrough .la-strikethrough__fx-select, .la-strikethrough .la-strikethrough__fx-spine, .la-strikethrough .la-strikethrough__line { animation: none !important; } }
`

export function StrikethroughIcon({ size = 24, animate, className, ...props }: StrikethroughIconProps) {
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
      className={`la-strikethrough${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-strikethrough-letter-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path d="M16 4H9a3 3 0 0 0-2.83 4" />
            <path d="M14 12a4 4 0 0 1 0 8H6" />
            <path className="la-strikethrough__fx-spine" d="M6.17 8C7 10.6 9 12 14 12" />
            <line className="la-strikethrough__line" pathLength={1} x1="4" x2="20" y1="12" y2="12" />
          </g>
        </mask>
        <mask id={`la-strikethrough-block-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-strikethrough__fx-block" x="1" y="1" width="22" height="22" rx="2" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-strikethrough__fx-select" mask={`url(#la-strikethrough-letter-${uid})`}>
        <rect className="la-strikethrough__fx-block" x="1" y="1" width="22" height="22" rx="2" fill="currentColor" stroke="none" />
      </g>
      <g mask={`url(#la-strikethrough-block-${uid})`}>
        <path d="M16 4H9a3 3 0 0 0-2.83 4" />
        <path d="M14 12a4 4 0 0 1 0 8H6" />
        <line className="la-strikethrough__line" pathLength={1} x1="4" x2="20" y1="12" y2="12" />
      </g>
    </svg>
  )
}

export default StrikethroughIcon
