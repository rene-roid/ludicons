import { type SVGProps, useId } from 'react'

export interface ClipboardIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A page is clipped on: the clip lifts, a written sheet slides down from under it onto the board, and the clip closes
// on it; a beat later it lifts again and the sheet slides back up out of sight.
const css = `
.la-clipboard .la-clipboard__fx-sheet, .la-clipboard .la-clipboard__fx-page { opacity: 0; }
.la-clipboard:hover .la-clipboard__fx-page, .la-clipboard.la-on .la-clipboard__fx-page { animation: la-clipboard-page 1.05s both; }
.la-clipboard:hover .la-clipboard__clip, .la-clipboard.la-on .la-clipboard__clip { animation: la-clipboard-clip 1.05s both; }
.la-clipboard:hover .la-clipboard__fx-sheet, .la-clipboard.la-on .la-clipboard__fx-sheet { animation: la-clipboard-sheet 1.05s both; }
@keyframes la-clipboard-page {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7.62% { opacity: 1; animation-timing-function: steps(1, end); }
  91.9%, 100% { opacity: 0; }
}
@keyframes la-clipboard-clip {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11.43%, 31.43% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  40%, 57.14% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.67%, 81.9% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.14%, 100% { transform: none; }
}
@keyframes la-clipboard-sheet {
  0% { opacity: 0; transform: translateY(-13px); animation-timing-function: steps(1, end); }
  7.62% { opacity: 1; transform: translateY(-13px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  36.19%, 62.86% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  91.43% { opacity: 1; transform: translateY(-13px); animation-timing-function: steps(1, end); }
  91.9%, 100% { opacity: 0; transform: translateY(-13px); }
}
@media (prefers-reduced-motion: reduce) { .la-clipboard .la-clipboard__fx-page, .la-clipboard .la-clipboard__clip, .la-clipboard .la-clipboard__fx-sheet { animation: none !important; } }
`

export function ClipboardIcon({ size = 24, animate, className, ...props }: ClipboardIconProps) {
  const id = `la-clipboard-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-clipboard${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-under`}>
          <path d="M5 7.6h14V21H5z" />
        </clipPath>
        <mask id={`${id}-words`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <g className="la-clipboard__fx-sheet">
            <rect x="7" y="0" width="10" height="19" rx="1" fill="#fff" stroke="none" />
            <path stroke="#000" strokeWidth={1.8} d="M9.9 11.5h4.2M9.9 15.5h2.4" />
          </g>
        </mask>
      </defs>
      <g clipPath={`url(#${id}-under)`}>
        <g mask={`url(#${id}-words)`}>
          <rect width="24" height="24" fill="currentColor" stroke="none" className="la-clipboard__fx-page" />
        </g>
      </g>
      <rect className="la-clipboard__clip" width="8" height="4" x="8" y="2" rx="1" ry="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
    </svg>
  )
}

export default ClipboardIcon
