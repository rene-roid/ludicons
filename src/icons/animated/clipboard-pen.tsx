import { useId, type SVGProps } from 'react'

export interface ClipboardPenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Filling in the page: the pen goes up to the top line and writes the sheet full, line under line under line, then
// goes back to its place while the ink runs off for a new page. A mask riding with the pen keeps the board and the
// clip clear of it.
const css = `
.la-clipboard-pen { overflow: visible; }
.la-clipboard-pen .la-clipboard-pen__pen { transform-box: view-box; transform-origin: 12.3px 21.4px; }
.la-clipboard-pen .la-clipboard-pen__fx-halo { opacity: 0; }
.la-clipboard-pen .la-clipboard-pen__fx-ink1 { opacity: 0; }
.la-clipboard-pen .la-clipboard-pen__fx-ink2 { opacity: 0; }
.la-clipboard-pen .la-clipboard-pen__fx-ink3 { opacity: 0; }
.la-clipboard-pen:hover .la-clipboard-pen__pen, .la-clipboard-pen.la-on .la-clipboard-pen__pen { animation: la-clipboard-pen-pen 1.35s both; }
.la-clipboard-pen:hover .la-clipboard-pen__fx-ink1, .la-clipboard-pen.la-on .la-clipboard-pen__fx-ink1 { animation: la-clipboard-pen-ink1 1.35s both; }
.la-clipboard-pen:hover .la-clipboard-pen__fx-ink2, .la-clipboard-pen.la-on .la-clipboard-pen__fx-ink2 { animation: la-clipboard-pen-ink2 1.35s both; }
.la-clipboard-pen:hover .la-clipboard-pen__fx-ink3, .la-clipboard-pen.la-on .la-clipboard-pen__fx-ink3 { animation: la-clipboard-pen-ink3 1.35s both; }
.la-clipboard-pen:hover .la-clipboard-pen__fx-halo, .la-clipboard-pen.la-on .la-clipboard-pen__fx-halo { animation: la-clipboard-pen-halo 1.35s both; }
@keyframes la-clipboard-pen-pen {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  15% { transform: translate(-4.3px, -10.4px) rotate(30deg); animation-timing-function: linear; }
  26% { transform: translate(0.7px, -10.4px) rotate(10deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  33% { transform: translate(-4.3px, -6.4px) rotate(30deg); animation-timing-function: linear; }
  44% { transform: translate(0.7px, -6.4px) rotate(10deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  51% { transform: translate(-4.3px, -2.4px) rotate(30deg); animation-timing-function: linear; }
  59%, 63% { transform: translate(-1.3px, -2.4px) rotate(18deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-clipboard-pen-ink1 {
  0%, 14.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  15% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: linear; }
  26%, 70% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  84% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.9; animation-timing-function: steps(1, end); }
  84.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@keyframes la-clipboard-pen-ink2 {
  0%, 32.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: linear; }
  44%, 74% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  88% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.9; animation-timing-function: steps(1, end); }
  88.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@keyframes la-clipboard-pen-ink3 {
  0%, 50.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  51% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: linear; }
  59%, 78% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  92% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.9; animation-timing-function: steps(1, end); }
  92.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@keyframes la-clipboard-pen-halo {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2% { opacity: 1; animation-timing-function: steps(1, end); }
  82%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-clipboard-pen .la-clipboard-pen__pen, .la-clipboard-pen .la-clipboard-pen__fx-ink1, .la-clipboard-pen .la-clipboard-pen__fx-ink2, .la-clipboard-pen .la-clipboard-pen__fx-ink3, .la-clipboard-pen .la-clipboard-pen__fx-halo { animation: none !important; } }
`

export function ClipboardPenIcon({ size = 24, animate, className, ...props }: ClipboardPenIconProps) {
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
      className={`la-clipboard-pen${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-clipboard-pen-under-${id}`} maskUnits="userSpaceOnUse" x="-24" y="-24" width="72" height="72">
          <rect x="-24" y="-24" width="72" height="72" fill="#fff" stroke="none" />
          <g className="la-clipboard-pen__fx-halo">
            <path className="la-clipboard-pen__pen" d="M21.34 15.664a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" fill="#000" stroke="#000" strokeWidth={4.4} />
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-clipboard-pen-under-${id})`}>
        <path d="M16 4h2a2 2 0 0 1 2 2v2" />
        <path d="M8 22H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        <rect x="8" y="2" width="8" height="4" rx="1" />
      </g>
      <path className="la-clipboard-pen__fx-ink1" pathLength={1} d="M8 11C9.666666666666666 11 11.333333333333334 11 13 11" />
      <path className="la-clipboard-pen__fx-ink2" pathLength={1} d="M8 15C9.666666666666666 15 11.333333333333334 15 13 15" />
      <path className="la-clipboard-pen__fx-ink3" pathLength={1} d="M8 19C9 19 10 19 11 19" />
      <path className="la-clipboard-pen__pen" d="M21.34 15.664a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
    </svg>
  )
}

export default ClipboardPenIcon
