import { type SVGProps, useId } from 'react'

export interface CopyleftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rights turned round: the C swings round to face right and the ring shuts solid, a copyright sign; then it kicks
// round again to the left and the black opens up from the middle: free to copy.
const css = `
.la-copyleft__c, .la-copyleft__disc, .la-copyleft__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-copyleft__disc, .la-copyleft__hole { transform: scale(0); }
.la-copyleft__fx-ink { opacity: 0; }
.la-copyleft:hover .la-copyleft__c, .la-copyleft.la-on .la-copyleft__c { animation: la-copyleft-c 1.15s both; }
.la-copyleft:hover .la-copyleft__line, .la-copyleft.la-on .la-copyleft__line { animation: la-copyleft-line 1.15s both; }
.la-copyleft:hover .la-copyleft__fx-ink, .la-copyleft.la-on .la-copyleft__fx-ink { animation: la-copyleft-ink 1.15s both; }
.la-copyleft:hover .la-copyleft__disc, .la-copyleft.la-on .la-copyleft__disc { animation: la-copyleft-disc 1.15s both; }
.la-copyleft:hover .la-copyleft__hole, .la-copyleft.la-on .la-copyleft__hole { animation: la-copyleft-hole 1.15s both; }
@keyframes la-copyleft-c {
  0% { transform: rotate(0deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.57% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  29.57% { transform: rotate(180deg); }
  52.17% { transform: rotate(180deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60% { transform: rotate(162deg); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  80.87% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  80.96%, 100% { transform: rotate(0deg); }
}
@keyframes la-copyleft-line {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  20% { opacity: 0; animation-timing-function: steps(1, end); }
  67.39%, 100% { opacity: 1; }
}
@keyframes la-copyleft-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14.78% { opacity: 1; animation-timing-function: steps(1, end); }
  83.48%, 100% { opacity: 0; }
}
@keyframes la-copyleft-disc {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  14.78% { transform: scale(0.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.57%, 100% { transform: scale(1); }
}
@keyframes la-copyleft-hole {
  0%, 62.61% { transform: scale(0); animation-timing-function: steps(1, end); }
  62.7% { transform: scale(0.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80.87% { transform: scale(1.05); animation-timing-function: steps(1, end); }
  83.57%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-copyleft .la-copyleft__c, .la-copyleft .la-copyleft__line, .la-copyleft .la-copyleft__fx-ink, .la-copyleft .la-copyleft__disc, .la-copyleft .la-copyleft__hole { animation: none !important; } }
`

export function CopyleftIcon({ size = 24, animate, className, ...props }: CopyleftIconProps) {
  const id = `la-copyleft-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-copyleft${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-disc`}><circle className="la-copyleft__disc" cx="12" cy="12" r="10.5" /></clipPath>
        <mask id={`${id}-open`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-copyleft__hole" cx="12" cy="12" r="10.5" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-c`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-copyleft__c" d="M9.17 14.83a4 4 0 1 0 0-5.66" stroke="#000" />
        </mask>
      </defs>
      <g mask={`url(#${id}-open)`}>
        <g clipPath={`url(#${id}-disc)`}>
          <circle className="la-copyleft__fx-ink" mask={`url(#${id}-c)`} cx="12" cy="12" r="10" fill="currentColor" stroke="none" />
        </g>
      </g>
      <circle cx="12" cy="12" r="10" />
      <g className="la-copyleft__line">
        <path className="la-copyleft__c" d="M9.17 14.83a4 4 0 1 0 0-5.66" />
      </g>
    </svg>
  )
}

export default CopyleftIcon
