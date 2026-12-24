import { type SVGProps, useId } from 'react'

export interface CloverIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Counting the leaves: ink grows out from the stalk into one leaf after another, one, two, three and the lucky
// fourth, and once all four are solid they open up again from the middle.
const css = `
.la-clover .la-clover__hole { transform: none; transform-box: view-box; transform-origin: 12px 12px; }
.la-clover .la-clover__fx-tl, .la-clover .la-clover__fx-tr, .la-clover .la-clover__fx-br, .la-clover .la-clover__fx-bl { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-clover:hover .la-clover__fx-tl, .la-clover.la-on .la-clover__fx-tl { animation: la-clover-tl 1.08s both; }
.la-clover:hover .la-clover__fx-tr, .la-clover.la-on .la-clover__fx-tr { animation: la-clover-tr 1.08s both; }
.la-clover:hover .la-clover__fx-br, .la-clover.la-on .la-clover__fx-br { animation: la-clover-br 1.08s both; }
.la-clover:hover .la-clover__fx-bl, .la-clover.la-on .la-clover__fx-bl { animation: la-clover-bl 1.08s both; }
.la-clover:hover .la-clover__hole, .la-clover.la-on .la-clover__hole { animation: la-clover-hole 1.08s both; }
@keyframes la-clover-tl {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  3.7% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  22.22% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  95.56%, 100% { opacity: 0; transform: none; }
}
@keyframes la-clover-tr {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  15.74% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  34.26% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  95.56%, 100% { opacity: 0; transform: none; }
}
@keyframes la-clover-br {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  27.78% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  46.3% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  95.56%, 100% { opacity: 0; transform: none; }
}
@keyframes la-clover-bl {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  39.81% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  58.33% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  95.56%, 100% { opacity: 0; transform: none; }
}
@keyframes la-clover-hole {
  0%, 68.52% { transform: scale(0); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  95.37%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-clover .la-clover__fx-tl, .la-clover .la-clover__fx-tr, .la-clover .la-clover__fx-br, .la-clover .la-clover__fx-bl, .la-clover .la-clover__hole { animation: none !important; } }
`

export function CloverIcon({ size = 24, animate, className, ...props }: CloverIconProps) {
  const id = `la-clover-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-clover${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-clover__hole" fill="#000" stroke="#000" d="M4.02 12a2.827 2.827 0 1 1 3.81-4.17A2.827 2.827 0 1 1 12 4.02a2.827 2.827 0 1 1 4.17 3.81A2.827 2.827 0 1 1 19.98 12a2.827 2.827 0 1 1-3.81 4.17A2.827 2.827 0 1 1 12 19.98a2.827 2.827 0 1 1-4.17-3.81A1 1 0 1 1 4 12" />
        </mask>
      </defs>
      <path d="M16.17 7.83 2 22" />
      <path d="M4.02 12a2.827 2.827 0 1 1 3.81-4.17A2.827 2.827 0 1 1 12 4.02a2.827 2.827 0 1 1 4.17 3.81A2.827 2.827 0 1 1 19.98 12a2.827 2.827 0 1 1-3.81 4.17A2.827 2.827 0 1 1 12 19.98a2.827 2.827 0 1 1-4.17-3.81A1 1 0 1 1 4 12" />
      <path d="m7.83 7.83 8.34 8.34" />
      <g mask={`url(#${id}-ink)`} fill="currentColor" stroke="none">
        <path className="la-clover__fx-tl" d="M11.3 11.3L5.6 11.93A2.75 2.75 0 1 1 7.25 7.25A2.75 2.75 0 1 1 11.93 5.6z" />
        <g transform="rotate(90 12 12)">
          <path className="la-clover__fx-tr" d="M11.3 11.3L5.6 11.93A2.75 2.75 0 1 1 7.25 7.25A2.75 2.75 0 1 1 11.93 5.6z" />
        </g>
        <g transform="rotate(180 12 12)">
          <path className="la-clover__fx-br" d="M11.3 11.3L5.6 11.93A2.75 2.75 0 1 1 7.25 7.25A2.75 2.75 0 1 1 11.93 5.6z" />
        </g>
        <g transform="rotate(270 12 12)">
          <path className="la-clover__fx-bl" d="M11.3 11.3L5.6 11.93A2.75 2.75 0 1 1 7.25 7.25A2.75 2.75 0 1 1 11.93 5.6z" />
        </g>
      </g>
    </svg>
  )
}

export default CloverIcon
