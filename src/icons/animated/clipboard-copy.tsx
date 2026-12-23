import { useId, type SVGProps } from 'react'

export interface ClipboardCopyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Copied: the arrow draws back out of the board and darts in, the board turns solid as it hits, and that solid
// duplicate lifts off, leaving the original behind; the two are held apart, then stacked square again.
const css = `
.la-clipboard-copy { overflow: visible; }
.la-clipboard-copy .la-clipboard-copy__fx-dup { opacity: 0; }
.la-clipboard-copy .la-clipboard-copy__fx-gap { opacity: 0; }
.la-clipboard-copy:hover .la-clipboard-copy__arrow, .la-clipboard-copy.la-on .la-clipboard-copy__arrow { animation: la-clipboard-copy-arrow 1.15s both; }
.la-clipboard-copy:hover .la-clipboard-copy__fx-dup, .la-clipboard-copy.la-on .la-clipboard-copy__fx-dup { animation: la-clipboard-copy-dup 1.15s both; }
.la-clipboard-copy:hover .la-clipboard-copy__fx-gap, .la-clipboard-copy.la-on .la-clipboard-copy__fx-gap { animation: la-clipboard-copy-gap 1.15s both; }
@keyframes la-clipboard-copy-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  14%, 17% { transform: translateX(2.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  24%, 100% { transform: none; }
}
@keyframes la-clipboard-copy-dup {
  0%, 23.9% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  24%, 30% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  50%, 68% { opacity: 1; transform: translate(-6px, -4px); animation-timing-function: cubic-bezier(.6, 0, .8, .5); }
  84% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  88%, 100% { opacity: 0; transform: none; }
}
@keyframes la-clipboard-copy-gap {
  0%, 23.9% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  24%, 30% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  50%, 68% { opacity: 1; transform: translate(-6px, -4px); animation-timing-function: cubic-bezier(.6, 0, .8, .5); }
  84% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  88%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-clipboard-copy .la-clipboard-copy__arrow, .la-clipboard-copy .la-clipboard-copy__fx-dup, .la-clipboard-copy .la-clipboard-copy__fx-gap { animation: none !important; } }
`

export function ClipboardCopyIcon({ size = 24, animate, className, ...props }: ClipboardCopyIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
        <mask id={`la-clipboard-copy-behind-${id}`} maskUnits="userSpaceOnUse" x="-24" y="-24" width="72" height="72">
          <rect x="-24" y="-24" width="72" height="72" fill="#fff" stroke="none" />
          <rect className="la-clipboard-copy__fx-gap" x="1.5" y=".5" width="21" height="24" rx="4" fill="#000" stroke="none" />
        </mask>
        <mask id={`la-clipboard-copy-cut-${id}`} maskUnits="userSpaceOnUse" x="-24" y="-24" width="72" height="72">
          <rect x="-24" y="-24" width="72" height="72" fill="#fff" stroke="none" />
          <path d="M21.5 14H12m3-3-3 3 3 3" stroke="#000" />
          <rect x="8" y="1" width="8" height="5" rx="1" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#la-clipboard-copy-behind-${id})`}>
        <g className="la-clipboard-copy__arrow">
          <path d="m15 11-3 3 3 3" />
          <path d="M20 14h-8" />
        </g>
        <path d="M16 4h2a2 2 0 0 1 2 2v4" />
        <path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
        <rect x="8" y="2" width="8" height="4" rx="1" />
      </g>
      <rect className="la-clipboard-copy__fx-dup" mask={`url(#la-clipboard-copy-cut-${id})`} x="3" y="3" width="18" height="20" rx="3" fill="currentColor" stroke="none" />
      <rect className="la-clipboard-copy__fx-dup" x="8" y="2" width="8" height="4" rx="1" />
    </svg>
  )
}

export default ClipboardCopyIcon
