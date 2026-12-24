import { type SVGProps, useId } from 'react'

export interface ComputerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Starting up: the picture opens from a line across the middle until the screen is lit solid, and two lines of text
// run out from the cursor in white; then the picture closes back to a line and is gone, and the cursor waits at the
// top of the screen.
const css = `
.la-computer .la-computer__fx-lit { opacity: 0; transform-box: view-box; transform-origin: 12px 8px; }
.la-computer .la-computer__fx-text-1, .la-computer .la-computer__fx-text-2 { opacity: 0; }
.la-computer:hover .la-computer__fx-lit, .la-computer.la-on .la-computer__fx-lit { animation: la-computer-lit 1.1s both; }
.la-computer:hover .la-computer__fx-text-1, .la-computer.la-on .la-computer__fx-text-1 { animation: la-computer-text-1 1.1s both; }
.la-computer:hover .la-computer__fx-text-2, .la-computer.la-on .la-computer__fx-text-2 { animation: la-computer-text-2 1.1s both; }
@keyframes la-computer-lit {
  0% { opacity: 1; transform: scaleY(0); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  20.91%, 70.91% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, .4, 1); }
  93.64% { opacity: 1; transform: scaleY(0); animation-timing-function: steps(1, end); }
  93.82%, 100% { opacity: 0; transform: scaleY(0); }
}
@keyframes la-computer-text-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  25.45% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  40%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-computer-text-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  41.82% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  54.55%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-computer .la-computer__fx-lit, .la-computer .la-computer__fx-text-1, .la-computer .la-computer__fx-text-2 { animation: none !important; } }
`

export function ComputerIcon({ size = 24, animate, className, ...props }: ComputerIconProps) {
  const id = `la-computer-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-computer${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-screen`}>
          <rect x="4" y="2" width="16" height="12" rx="2" />
        </clipPath>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path stroke="#000" d="M8 6h1" />
          <path className="la-computer__fx-text-1" pathLength={1} stroke="#000" d="M8 6h6" />
          <path className="la-computer__fx-text-2" pathLength={1} stroke="#000" d="M8 10h8" />
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-computer__fx-lit" fill="#000" stroke="none" d="M4 2h16v12H4z" />
        </mask>
      </defs>
      <path d="M12 18h6" />
      <path d="M6 18h.01" />
      <g mask={`url(#${id}-bare)`}>
        <path d="M8 6h1" />
      </g>
      <rect x="2" y="14" width="20" height="8" rx="2" />
      <rect x="4" y="2" width="16" height="12" rx="2" />
      <g mask={`url(#${id}-ink)`}>
        <g clipPath={`url(#${id}-screen)`}>
          <path className="la-computer__fx-lit" fill="currentColor" stroke="none" d="M4 2h16v12H4z" />
        </g>
      </g>
    </svg>
  )
}

export default ComputerIcon
