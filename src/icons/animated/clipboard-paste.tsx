import { type SVGProps, useId } from 'react'

export interface ClipboardPasteIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pasted: ink fills the board from the left as the arrow draws back into it, then the arrow shoots out of the side
// and the ink pours out after it, and the arrow glides home.
const css = `
.la-clipboard-paste .la-clipboard-paste__fx-ink, .la-clipboard-paste .la-clipboard-paste__fx-wipe { opacity: 0; }
.la-clipboard-paste:hover .la-clipboard-paste__arrow, .la-clipboard-paste.la-on .la-clipboard-paste__arrow { animation: la-clipboard-paste-arrow 1.05s both; }
.la-clipboard-paste:hover .la-clipboard-paste__fx-wipe, .la-clipboard-paste.la-on .la-clipboard-paste__fx-wipe { animation: la-clipboard-paste-wipe 1.05s both; }
.la-clipboard-paste:hover .la-clipboard-paste__fx-ink, .la-clipboard-paste.la-on .la-clipboard-paste__fx-ink { animation: la-clipboard-paste-ink 1.05s both; }
@keyframes la-clipboard-paste-arrow {
  0%, 5.71% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.29%, 43.81% { transform: translateX(-2.4px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  60.95%, 64.76% { transform: translateX(2.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33%, 100% { transform: none; }
}
@keyframes la-clipboard-paste-wipe {
  0% { opacity: 1; transform: translateX(-18.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.57%, 45.71% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  74.29% { opacity: 1; transform: translateX(18.5px); animation-timing-function: steps(1, end); }
  74.48%, 100% { opacity: 0; transform: translateX(18.5px); }
}
@keyframes la-clipboard-paste-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  91.43%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-clipboard-paste .la-clipboard-paste__arrow, .la-clipboard-paste .la-clipboard-paste__fx-wipe, .la-clipboard-paste .la-clipboard-paste__fx-ink { animation: none !important; } }
`

export function ClipboardPasteIcon({ size = 24, animate, className, ...props }: ClipboardPasteIconProps) {
  const id = `la-clipboard-paste-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-clipboard-paste${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-board`}>
          <rect x="4" y="4" width="16" height="18" rx="2" />
        </clipPath>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect className="la-clipboard-paste__fx-wipe" x="3" y="3" width="18" height="20" fill="#fff" stroke="none" />
          <rect x="7" y="1" width="10" height="7" rx="2" fill="#000" stroke="none" />
          <g className="la-clipboard-paste__arrow" stroke="#000">
            <path d="M12 14h8" />
            <path d="m17 17 3-3-3-3" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g clipPath={`url(#${id}-board)`}>
            <rect className="la-clipboard-paste__fx-wipe" x="3" y="3" width="18" height="20" fill="#000" stroke="none" />
          </g>
        </mask>
      </defs>
      <path d="M16 4h2a2 2 0 0 1 2 2v2.37" />
      <path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.37" />
      <rect x="8" y="2" width="8" height="4" rx="1" />
      <g mask={`url(#${id}-bare)`}>
        <g className="la-clipboard-paste__arrow">
          <path d="M12 14h8" />
          <path d="m17 17 3-3-3-3" />
        </g>
      </g>
      <g mask={`url(#${id}-ink)`}>
        <rect className="la-clipboard-paste__fx-ink" x="4" y="4" width="16" height="18" rx="2" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default ClipboardPasteIcon
