import { type SVGProps, useId } from 'react'

export interface ClipboardCopyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Copied: the arrow draws back out of the board and drives in, and ink pours in behind it from the side it came from
// until the board is full; it is held for a beat and runs off the far side as the arrow settles.
const css = `
.la-clipboard-copy .la-clipboard-copy__fx-ink, .la-clipboard-copy .la-clipboard-copy__fx-wipe { opacity: 0; }
.la-clipboard-copy:hover .la-clipboard-copy__arrow, .la-clipboard-copy.la-on .la-clipboard-copy__arrow { animation: la-clipboard-copy-arrow 1.05s both; }
.la-clipboard-copy:hover .la-clipboard-copy__fx-wipe, .la-clipboard-copy.la-on .la-clipboard-copy__fx-wipe { animation: la-clipboard-copy-wipe 1.05s both; }
.la-clipboard-copy:hover .la-clipboard-copy__fx-ink, .la-clipboard-copy.la-on .la-clipboard-copy__fx-ink { animation: la-clipboard-copy-ink 1.05s both; }
@keyframes la-clipboard-copy-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.95% { transform: translateX(2.8px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  40%, 45.71% { transform: translateX(-1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.19%, 100% { transform: none; }
}
@keyframes la-clipboard-copy-wipe {
  0%, 24.76% { opacity: 1; transform: translateX(18.5px); animation-timing-function: cubic-bezier(.35, 0, .3, 1); }
  47.62%, 60.95% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.48% { opacity: 1; transform: translateX(-18.5px); animation-timing-function: steps(1, end); }
  90.67%, 100% { opacity: 0; transform: translateX(-18.5px); }
}
@keyframes la-clipboard-copy-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  91.43%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-clipboard-copy .la-clipboard-copy__arrow, .la-clipboard-copy .la-clipboard-copy__fx-wipe, .la-clipboard-copy .la-clipboard-copy__fx-ink { animation: none !important; } }
`

export function ClipboardCopyIcon({ size = 24, animate, className, ...props }: ClipboardCopyIconProps) {
  const id = `la-clipboard-copy-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-clipboard-copy${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-board`}>
          <rect x="4" y="4" width="16" height="18" rx="2" />
        </clipPath>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect className="la-clipboard-copy__fx-wipe" x="3" y="3" width="18" height="20" fill="#fff" stroke="none" />
          <rect x="7" y="1" width="10" height="7" rx="2" fill="#000" stroke="none" />
          <g className="la-clipboard-copy__arrow" stroke="#000">
            <path d="M20 14h-8" />
            <path d="m15 11-3 3 3 3" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g clipPath={`url(#${id}-board)`}>
            <rect className="la-clipboard-copy__fx-wipe" x="3" y="3" width="18" height="20" fill="#000" stroke="none" />
          </g>
        </mask>
      </defs>
      <path d="M16 4h2a2 2 0 0 1 2 2v4" />
      <path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
      <rect x="8" y="2" width="8" height="4" rx="1" />
      <g mask={`url(#${id}-bare)`}>
        <g className="la-clipboard-copy__arrow">
          <path d="M20 14h-8" />
          <path d="m15 11-3 3 3 3" />
        </g>
      </g>
      <g mask={`url(#${id}-ink)`}>
        <rect className="la-clipboard-copy__fx-ink" x="4" y="4" width="16" height="18" rx="2" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default ClipboardCopyIcon
