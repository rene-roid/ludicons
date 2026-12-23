import { useId, type SVGProps } from 'react'

export interface ClipboardIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Clip it on: the clip springs up, a written sheet is slid up the board and under it, and the clip snaps down on
// the sheet, dipping the board. A beat later the clip opens again and the sheet drops out.
const css = `
.la-clipboard { overflow: visible; }
.la-clipboard .la-clipboard__fx-page { opacity: 0; }
.la-clipboard .la-clipboard__fx-gap { opacity: 0; }
.la-clipboard:hover .la-clipboard__all, .la-clipboard.la-on .la-clipboard__all { animation: la-clipboard-all 1.2s both; }
.la-clipboard:hover .la-clipboard__clip, .la-clipboard.la-on .la-clipboard__clip { animation: la-clipboard-clip 1.2s both; }
.la-clipboard:hover .la-clipboard__fx-page, .la-clipboard.la-on .la-clipboard__fx-page { animation: la-clipboard-page 1.2s both; }
.la-clipboard:hover .la-clipboard__fx-gap, .la-clipboard.la-on .la-clipboard__fx-gap { animation: la-clipboard-gap 1.2s both; }
@keyframes la-clipboard-all {
  0%, 38% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41%, 46% { transform: translateY(1px); animation-timing-function: ease-out; }
  54%, 100% { transform: none; }
}
@keyframes la-clipboard-clip {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  9%, 34% { transform: translateY(-2.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  39%, 70% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  76%, 86% { transform: translateY(-2.5px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-clipboard-page {
  0% { opacity: 0; transform: translateY(17.5px); animation-timing-function: steps(1, end); }
  4% { opacity: 1; transform: translateY(17.5px); animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  33%, 73% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  92% { opacity: 1; transform: translateY(17.5px); animation-timing-function: steps(1, end); }
  92.1%, 100% { opacity: 0; transform: translateY(17.5px); }
}
@keyframes la-clipboard-gap {
  0% { opacity: 0; transform: translateY(17.5px); animation-timing-function: steps(1, end); }
  4% { opacity: 1; transform: translateY(17.5px); animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  33%, 73% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  92% { opacity: 1; transform: translateY(17.5px); animation-timing-function: steps(1, end); }
  92.1%, 100% { opacity: 0; transform: translateY(17.5px); }
}
@media (prefers-reduced-motion: reduce) { .la-clipboard .la-clipboard__all, .la-clipboard .la-clipboard__clip, .la-clipboard .la-clipboard__fx-page, .la-clipboard .la-clipboard__fx-gap { animation: none !important; } }
`

export function ClipboardIcon({ size = 24, animate, className, ...props }: ClipboardIconProps) {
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
      className={`la-clipboard${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-clipboard-behind-${id}`} maskUnits="userSpaceOnUse" x="-24" y="-24" width="72" height="72">
          <rect x="-24" y="-24" width="72" height="72" fill="#fff" stroke="none" />
          <rect className="la-clipboard__fx-gap" x="5.5" y="4.5" width="13" height="16" rx="2" fill="#000" stroke="none" />
        </mask>
        <mask id={`la-clipboard-page-${id}`} maskUnits="userSpaceOnUse" x="-24" y="-24" width="72" height="72">
          <rect x="-24" y="-24" width="72" height="72" fill="#fff" stroke="none" />
          <path d="M10 11.5h4" stroke="#000" />
          <path d="M10 15.5h2" stroke="#000" />
        </mask>
        <mask id={`la-clipboard-under-${id}`} maskUnits="userSpaceOnUse" x="-24" y="-24" width="72" height="72">
          <rect x="-24" y="-24" width="72" height="72" fill="#fff" stroke="none" />
          <rect className="la-clipboard__clip" x="8" y="1" width="8" height="5" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-clipboard__all">
        <g mask={`url(#la-clipboard-behind-${id})`}>
          <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        </g>
        <g mask={`url(#la-clipboard-under-${id})`}>
          <rect className="la-clipboard__fx-page" mask={`url(#la-clipboard-page-${id})`} x="7" y="6" width="10" height="13" rx="1" fill="currentColor" stroke="none" />
        </g>
        <rect className="la-clipboard__clip" width="8" height="4" x="8" y="2" rx="1" ry="1" />
      </g>
    </svg>
  )
}

export default ClipboardIcon
