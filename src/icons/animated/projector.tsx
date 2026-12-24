import { type SVGProps, useId } from 'react'

export interface ProjectorIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The show starts: the beams draw into the lens, the lamp lights up solid and throws them out far across the room; then it dims from
// the middle and they draw back to their length.
const css = `
.la-projector .la-projector__fx-lamp, .la-projector .la-projector__fx-left, .la-projector .la-projector__fx-mid, .la-projector .la-projector__fx-right { opacity: 0; }
.la-projector .la-projector__hole { transform-box: view-box; transform-origin: 9px 13px; }
.la-projector:hover .la-projector__rays, .la-projector.la-on .la-projector__rays { animation: la-projector-rays 1s both; }
.la-projector:hover .la-projector__fx-lamp, .la-projector.la-on .la-projector__fx-lamp { animation: la-projector-fx-lamp 1s both; }
.la-projector:hover .la-projector__hole, .la-projector.la-on .la-projector__hole { animation: la-projector-hole 1s both; }
.la-projector:hover .la-projector__fx-left, .la-projector.la-on .la-projector__fx-left { animation: la-projector-fx-left 1s both; }
.la-projector:hover .la-projector__fx-mid, .la-projector.la-on .la-projector__fx-mid { animation: la-projector-fx-mid 1s both; }
.la-projector:hover .la-projector__fx-right, .la-projector.la-on .la-projector__fx-right { animation: la-projector-fx-right 1s both; }
@keyframes la-projector-rays {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  99%, 100% { opacity: 1; }
}
@keyframes la-projector-fx-lamp {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  99%, 100% { opacity: 0; }
}
@keyframes la-projector-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19%, 64% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-projector-fx-left {
  0% { opacity: 1; stroke-dasharray: 0.588 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  15% { opacity: 1; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  15.1% { opacity: 0; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  22% { opacity: 1; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  43%, 62% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  95%, 99% { opacity: 1; stroke-dasharray: 0.588 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 0.588 3; stroke-dashoffset: 0; }
}
@keyframes la-projector-fx-mid {
  0% { opacity: 1; stroke-dasharray: 0.625 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  15% { opacity: 1; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  15.1% { opacity: 0; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  27% { opacity: 1; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  48%, 64.5% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  95%, 99% { opacity: 1; stroke-dasharray: 0.625 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 0.625 3; stroke-dashoffset: 0; }
}
@keyframes la-projector-fx-right {
  0% { opacity: 1; stroke-dasharray: 0.417 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  15% { opacity: 1; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  15.1% { opacity: 0; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  32% { opacity: 1; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  53%, 67% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  95%, 99% { opacity: 1; stroke-dasharray: 0.417 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 0.417 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-projector .la-projector__rays, .la-projector .la-projector__fx-lamp, .la-projector .la-projector__hole, .la-projector .la-projector__fx-left, .la-projector .la-projector__fx-mid, .la-projector .la-projector__fx-right { animation: none !important; } }
`

export function ProjectorIcon({ size = 24, animate, className, ...props }: ProjectorIconProps) {
  const id = `la-projector-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-projector${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-hole`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-projector__hole" cx="9" cy="13" r="3" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-projector__rays">
        <path d="M5 7 3 5" />
        <path d="M9 6V3" />
        <path d="m13 7 2-2" />
      </g>
      <path className="la-projector__fx-left" pathLength={1} d="M5 7 1.6 3.6" />
      <path className="la-projector__fx-mid" pathLength={1} d="M9 6V1.2" />
      <path className="la-projector__fx-right" pathLength={1} d="m13 7 4.8-4.8" />
      <circle cx="9" cy="13" r="3" />
      <g mask={`url(#${id}-hole)`}>
        <circle className="la-projector__fx-lamp" cx="9" cy="13" r="3" fill="currentColor" stroke="none" />
      </g>
      <path d="M11.83 12H20a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h2.17" />
      <path d="M16 16h2" />
    </svg>
  )
}

export default ProjectorIcon
