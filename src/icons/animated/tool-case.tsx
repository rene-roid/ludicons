import { useId, type SVGProps } from 'react'

export interface ToolCaseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The right tool for the job: the bits duck into the case and it hands out a hammer, then a wrench, before the bits
// come back up.
const css = `
.la-tool-case .la-tool-case__fx-hammer, .la-tool-case .la-tool-case__fx-wrench { opacity: 0; }
.la-tool-case:hover .la-tool-case__bits, .la-tool-case.la-on .la-tool-case__bits { animation: la-tool-case-bits 1.4s both; }
.la-tool-case:hover .la-tool-case__case, .la-tool-case.la-on .la-tool-case__case { animation: la-tool-case-case 1.4s both; }
.la-tool-case:hover .la-tool-case__fx-hammer, .la-tool-case.la-on .la-tool-case__fx-hammer { animation: la-tool-case-hammer 1.4s both; }
.la-tool-case:hover .la-tool-case__fx-wrench, .la-tool-case.la-on .la-tool-case__fx-wrench { animation: la-tool-case-wrench 1.4s both; }
@keyframes la-tool-case-bits {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11% { transform: translateY(12px); animation-timing-function: steps(1, end); }
  81% { transform: translateY(12px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-tool-case-case {
  0%, 10% { transform: none; animation-timing-function: steps(1, end); }
  11% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19%, 42% { transform: none; animation-timing-function: steps(1, end); }
  43% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51%, 77% { transform: none; animation-timing-function: steps(1, end); }
  78% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-tool-case-hammer {
  0% { opacity: 0; transform: translateY(13px); animation-timing-function: steps(1, end); }
  14% { opacity: 1; transform: translateY(13px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23%, 36% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43% { opacity: 1; transform: translateY(13px); animation-timing-function: steps(1, end); }
  43.5%, 100% { opacity: 0; transform: translateY(13px); }
}
@keyframes la-tool-case-wrench {
  0% { opacity: 0; transform: translateY(13px); animation-timing-function: steps(1, end); }
  47% { opacity: 1; transform: translateY(13px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56%, 71% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78% { opacity: 1; transform: translateY(13px); animation-timing-function: steps(1, end); }
  78.5%, 100% { opacity: 0; transform: translateY(13px); }
}
@media (prefers-reduced-motion: reduce) { .la-tool-case .la-tool-case__bits, .la-tool-case .la-tool-case__case, .la-tool-case .la-tool-case__fx-hammer, .la-tool-case .la-tool-case__fx-wrench { animation: none !important; } }
`

export function ToolCaseIcon({ size = 24, animate, className, ...props }: ToolCaseIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const insideId = `la-tool-case-inside-${uid}`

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
      className={`la-tool-case${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={insideId} maskUnits="userSpaceOnUse" stroke="none" x="0" y="0" width="24" height="24">
          <rect width="24" height="12" fill="white" />
        </mask>
      </defs>
      <g mask={`url(#${insideId})`}>
        <g className="la-tool-case__bits">
          <path d="m14.5 4.058.571-1.429a1 1 0 0 1 1.3-.558l5 2a1 1 0 0 1 .549.534.88.88 0 0 1 .01.765l-2.332 5.83" />
          <path d="M15.634 11a2 2 0 0 0-.186-.34l-1.17-1.757 1.31-1.656a2 2 0 0 0-2.109-3.165l-2.032.57-1.17-1.758a2 2 0 0 0-3.664 1.028l-.086 2.11-2.032.568a2 2 0 0 0-.155 3.8l1.617.6" />
        </g>
        {/* the tools it hands out */}
        <path className="la-tool-case__fx-hammer" fill="currentColor" stroke="none" d="M7 .8h8.4c2 0 3.6 1.2 4.4 3.4.2.6-.4 1-.9.7-1.2-.8-2.4-1-3.7-.7v1.2a.8.8 0 0 1-.8.8h-1V14h-2.8V6.2H7a1 1 0 0 1-1-1V1.8a1 1 0 0 1 1-1z" />
        <path className="la-tool-case__fx-wrench" fill="currentColor" stroke="none" d="M10 .9a.5.5 0 0 1 .7.5v3.3a.6.6 0 0 0 .6.6h1.4a.6.6 0 0 0 .6-.6V1.4a.5.5 0 0 1 .7-.5 4.6 4.6 0 0 1-.5 8.4V14h-3V9.3A4.6 4.6 0 0 1 10 .9z" />
      </g>
      <g className="la-tool-case__case">
        <path d="M10 15h4" />
        <path d="M4 12.006A1 1 0 0 1 4.994 11H19a1 1 0 0 1 1 1v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
      </g>
    </svg>
  )
}

export default ToolCaseIcon
