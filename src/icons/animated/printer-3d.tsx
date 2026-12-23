import { useId, type SVGProps } from 'react'

export interface Printer3dIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Printing: the finished part goes, the print head comes down on its beam and runs across the bed laying one solid
// layer, steps up and lays the next on its way back, then parks while the block sets into the finished part.
const css = `
.la-printer-3d .la-printer-3d__fx-beam, .la-printer-3d .la-printer-3d__fx-lay-1, .la-printer-3d .la-printer-3d__fx-lay-2 { opacity: 0; }
.la-printer-3d:hover .la-printer-3d__head, .la-printer-3d.la-on .la-printer-3d__head { animation: la-printer-3d-head 1.2s both; }
.la-printer-3d:hover .la-printer-3d__headmask, .la-printer-3d.la-on .la-printer-3d__headmask { animation: la-printer-3d-head 1.2s both; }
.la-printer-3d:hover .la-printer-3d__fx-beam, .la-printer-3d.la-on .la-printer-3d__fx-beam { animation: la-printer-3d-fx-beam 1.2s both; }
.la-printer-3d:hover .la-printer-3d__beam, .la-printer-3d.la-on .la-printer-3d__beam { animation: la-printer-3d-beam 1.2s both; }
.la-printer-3d:hover .la-printer-3d__part, .la-printer-3d.la-on .la-printer-3d__part { animation: la-printer-3d-part 1.2s both; }
.la-printer-3d:hover .la-printer-3d__fx-lay-1, .la-printer-3d.la-on .la-printer-3d__fx-lay-1 { animation: la-printer-3d-fx-lay-1 1.2s both; }
.la-printer-3d:hover .la-printer-3d__fx-lay-2, .la-printer-3d.la-on .la-printer-3d__fx-lay-2 { animation: la-printer-3d-fx-lay-2 1.2s both; }
@keyframes la-printer-3d-head {
  0% { transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  12% { transform: translate(-1.7px, 3.4px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  36% { transform: translate(5px, 3.4px); animation-timing-function: ease-in-out; }
  42% { transform: translate(5px, 1.4px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  68% { transform: translate(-1.7px, 1.4px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  74% { transform: translate(-1.7px, 0px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  90%, 100% { transform: translate(0px, 0px); }
}
@keyframes la-printer-3d-fx-beam {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  .1% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  12%, 36% { opacity: 1; transform: translateY(3.4px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  42%, 68% { opacity: 1; transform: translateY(1.4px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  74%, 90% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  90.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-printer-3d-beam {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  .1% { opacity: 0; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 1; }
}
@keyframes la-printer-3d-part {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  10% { opacity: 1; transform: translateY(6px); animation-timing-function: steps(1, end); }
  10.1% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  76%, 100% { opacity: 1; transform: none; }
}
@keyframes la-printer-3d-fx-lay-1 {
  0% { opacity: 0; stroke-dasharray: .01 2; animation-timing-function: steps(1, end); }
  13% { opacity: 1; stroke-dasharray: .01 2; animation-timing-function: ease-in-out; }
  36% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  76%, 100% { opacity: 0; stroke-dasharray: 1.05 2; }
}
@keyframes la-printer-3d-fx-lay-2 {
  0% { opacity: 0; stroke-dasharray: .01 2; animation-timing-function: steps(1, end); }
  42.5% { opacity: 1; stroke-dasharray: .01 2; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  68% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  76%, 100% { opacity: 0; stroke-dasharray: 1.05 2; }
}
@media (prefers-reduced-motion: reduce) { .la-printer-3d .la-printer-3d__head, .la-printer-3d .la-printer-3d__headmask, .la-printer-3d .la-printer-3d__fx-beam, .la-printer-3d .la-printer-3d__beam, .la-printer-3d .la-printer-3d__part, .la-printer-3d .la-printer-3d__fx-lay-1, .la-printer-3d .la-printer-3d__fx-lay-2 { animation: none !important; } }
`

export function Printer3dIcon({ size = 24, animate, className, ...props }: Printer3dIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const bedId = `la-printer-3d-bed-${uid}`
  const headId = `la-printer-3d-head-${uid}`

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
      className={`la-printer-3d${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={bedId}>
          <rect width="24" height="20" />
        </clipPath>
        <mask id={headId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path className="la-printer-3d__headmask" d="M8.635 10.093A2 2 0 0 1 8 8.631V7a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-.293.707l-1 1a1 1 0 0 1-1.414 0z" fill="black" stroke="none" />
        </mask>
      </defs>
      <path d="M4 20h16" />
      <path d="M4 22V4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v18" />
      <g clipPath={`url(#${bedId})`}>
        <path className="la-printer-3d__part" d="M15 20v-3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" />
      </g>
      <path className="la-printer-3d__fx-lay-1" pathLength={1} d="M8 18h7" />
      <path className="la-printer-3d__fx-lay-2" pathLength={1} d="M15 16.5H8" />
      <g className="la-printer-3d__beam">
        <path d="M12 8h8" />
        <path d="M4 8h4" />
      </g>
      <g mask={`url(#${headId})`}>
        <path className="la-printer-3d__fx-beam" d="M4 8h16" />
      </g>
      <g className="la-printer-3d__head">
        <path d="M10 11v1" />
        <path d="M8.635 10.093A2 2 0 0 1 8 8.631V7a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-.293.707l-1 1a1 1 0 0 1-1.414 0z" />
      </g>
    </svg>
  )
}

export default Printer3dIcon
