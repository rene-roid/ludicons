import { useId, type SVGProps } from 'react'

export interface ClipboardXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rejected: two hard slashes put the X on the sheet, each one jolting the board; the clip springs open and the
// crossed-out sheet drops off the board, with the X pressed so hard that it went through to the page below.
const css = `
.la-clipboard-x { overflow: visible; }
.la-clipboard-x .la-clipboard-x__fx-page { opacity: 0; transform-box: view-box; transform-origin: 12px 14px; }
.la-clipboard-x .la-clipboard-x__fx-gap { opacity: 0; transform-box: view-box; transform-origin: 12px 14px; }
.la-clipboard-x:hover .la-clipboard-x__all, .la-clipboard-x.la-on .la-clipboard-x__all { animation: la-clipboard-x-all 1.2s both; }
.la-clipboard-x:hover .la-clipboard-x__clip, .la-clipboard-x.la-on .la-clipboard-x__clip { animation: la-clipboard-x-clip 1.2s both; }
.la-clipboard-x:hover .la-clipboard-x__cut1, .la-clipboard-x.la-on .la-clipboard-x__cut1 { animation: la-clipboard-x-cut1 1.2s both; }
.la-clipboard-x:hover .la-clipboard-x__cut2, .la-clipboard-x.la-on .la-clipboard-x__cut2 { animation: la-clipboard-x-cut2 1.2s both; }
.la-clipboard-x:hover .la-clipboard-x__fx-page, .la-clipboard-x.la-on .la-clipboard-x__fx-page { animation: la-clipboard-x-page 1.2s both; }
.la-clipboard-x:hover .la-clipboard-x__fx-gap, .la-clipboard-x.la-on .la-clipboard-x__fx-gap { animation: la-clipboard-x-gap 1.2s both; }
@keyframes la-clipboard-x-all {
  0%, 24% { transform: none; animation-timing-function: ease-out; }
  27% { transform: translateY(1px); animation-timing-function: ease-out; }
  34%, 38% { transform: none; animation-timing-function: ease-out; }
  41%, 46% { transform: translateY(1px); animation-timing-function: ease-out; }
  54%, 100% { transform: none; }
}
@keyframes la-clipboard-x-clip {
  0%, 47% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  53%, 74% { transform: translateY(-2.5px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-clipboard-x-cut1 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  9% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.85; animation-timing-function: steps(1, end); }
  9.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  18% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.85; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  25%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-clipboard-x-cut2 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  9% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.85; animation-timing-function: steps(1, end); }
  9.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.85; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  40%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-clipboard-x-page {
  0%, 40.9% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  41%, 52% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 1; transform: translateY(17.5px) rotate(16deg); animation-timing-function: steps(1, end); }
  80.1%, 100% { opacity: 0; transform: translateY(17.5px) rotate(16deg); }
}
@keyframes la-clipboard-x-gap {
  0%, 40.9% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  41%, 52% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 1; transform: translateY(17.5px) rotate(16deg); animation-timing-function: steps(1, end); }
  80.1%, 100% { opacity: 0; transform: translateY(17.5px) rotate(16deg); }
}
@media (prefers-reduced-motion: reduce) { .la-clipboard-x .la-clipboard-x__all, .la-clipboard-x .la-clipboard-x__clip, .la-clipboard-x .la-clipboard-x__cut1, .la-clipboard-x .la-clipboard-x__cut2, .la-clipboard-x .la-clipboard-x__fx-page, .la-clipboard-x .la-clipboard-x__fx-gap { animation: none !important; } }
`

export function ClipboardXIcon({ size = 24, animate, className, ...props }: ClipboardXIconProps) {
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
      className={`la-clipboard-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-clipboard-x-behind-${id}`} maskUnits="userSpaceOnUse" x="-24" y="-24" width="72" height="72">
          <rect x="-24" y="-24" width="72" height="72" fill="#fff" stroke="none" />
          <rect className="la-clipboard-x__fx-gap" x="5.5" y="6" width="13" height="14.5" rx="2" fill="#000" stroke="none" />
        </mask>
        <mask id={`la-clipboard-x-page-${id}`} maskUnits="userSpaceOnUse" x="-24" y="-24" width="72" height="72">
          <rect x="-24" y="-24" width="72" height="72" fill="#fff" stroke="none" />
          <path d="m14.5 11.5-5 5M9.5 11.5l5 5" stroke="#000" />
        </mask>
      </defs>
      <g className="la-clipboard-x__all">
        <g mask={`url(#la-clipboard-x-behind-${id})`}>
          <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
          <path className="la-clipboard-x__cut1" pathLength={1} d="m14.5 11.5-5 5" />
          <path className="la-clipboard-x__cut2" pathLength={1} d="m9.5 11.5 5 5" />
        </g>
        <rect className="la-clipboard-x__fx-page" mask={`url(#la-clipboard-x-page-${id})`} x="7" y="7" width="10" height="12" rx="1" fill="currentColor" stroke="none" />
        <rect className="la-clipboard-x__clip" width="8" height="4" x="8" y="2" rx="1" ry="1" />
      </g>
    </svg>
  )
}

export default ClipboardXIcon
