import type { SVGProps } from 'react'

export interface FolderClockPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Time's up: a dark wedge sweeps round the dial like a kitchen timer, and when it is full the clock rings, rattling and sending sound waves through the folder, then the wedge runs out.
const css = `
.la-folder-clock-playful__fx-time { transform-box: view-box; transform-origin: 17px 17px; transform: rotate(-90deg); opacity: 0; }
.la-folder-clock-playful__fx-near, .la-folder-clock-playful__fx-far { opacity: 0; }
.la-folder-clock-playful:hover .la-folder-clock-playful__clock, .la-folder-clock-playful.la-on .la-folder-clock-playful__clock { animation: la-folder-clock-playful-ring 1.2s both; }
.la-folder-clock-playful:hover .la-folder-clock-playful__fx-time, .la-folder-clock-playful.la-on .la-folder-clock-playful__fx-time { animation: la-folder-clock-playful-time 1.2s both; }
.la-folder-clock-playful:hover .la-folder-clock-playful__fx-near, .la-folder-clock-playful.la-on .la-folder-clock-playful__fx-near { animation: la-folder-clock-playful-near 1.2s steps(1, end) both; }
.la-folder-clock-playful:hover .la-folder-clock-playful__fx-far, .la-folder-clock-playful.la-on .la-folder-clock-playful__fx-far { animation: la-folder-clock-playful-far 1.2s steps(1, end) both; }
@keyframes la-folder-clock-playful-ring {
  0%, 42% { transform: none; animation-timing-function: ease-in-out; }
  45% { transform: translate(-0.9px, -0.6px); animation-timing-function: ease-in-out; }
  49% { transform: translate(0.9px, 0px); animation-timing-function: ease-in-out; }
  53% { transform: translate(-0.9px, -0.6px); animation-timing-function: ease-in-out; }
  57% { transform: translate(0.9px, 0px); animation-timing-function: ease-in-out; }
  61% { transform: translate(-0.9px, -0.6px); animation-timing-function: ease-in-out; }
  65% { transform: translate(0.9px, 0px); animation-timing-function: ease-in-out; }
  70%, 100% { transform: none; }
}
@keyframes la-folder-clock-playful-time {
  0% { opacity: 1; stroke-dasharray: 0 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .7, 1); }
  41.9% { opacity: 1; stroke-dasharray: 1.1 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  42%, 70.9% { opacity: 1; stroke-dasharray: none; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  71% { opacity: 1; stroke-dasharray: 1.1 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  93% { opacity: 1; stroke-dasharray: 1.1 3; stroke-dashoffset: -1.1; animation-timing-function: steps(1, end); }
  93.1%, 100% { opacity: 0; stroke-dasharray: 1.1 3; stroke-dashoffset: -1.1; }
}
@keyframes la-folder-clock-playful-near {
  0% { opacity: 0; }
  44% { opacity: 1; }
  57% { opacity: 0; }
  60% { opacity: 1; }
  70%, 100% { opacity: 0; }
}
@keyframes la-folder-clock-playful-far {
  0% { opacity: 0; }
  49% { opacity: 1; }
  57% { opacity: 0; }
  64% { opacity: 1; }
  74%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-clock-playful .la-folder-clock-playful__clock, .la-folder-clock-playful .la-folder-clock-playful__fx-time, .la-folder-clock-playful .la-folder-clock-playful__fx-near, .la-folder-clock-playful .la-folder-clock-playful__fx-far { animation: none !important; } }
`

export function FolderClockPlayfulIcon({ size = 24, animate, className, ...props }: FolderClockPlayfulIconProps) {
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
      className={`la-folder-clock-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M8.512 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1.516" />
      <path className="la-folder-clock-playful__fx-near" d="M9.03 13.78A8.6 8.6 0 0 1 13.78 9.03" />
      <path className="la-folder-clock-playful__fx-far" d="M6.13 12.16A11.9 11.9 0 0 1 9.35 7.88" />
      <g className="la-folder-clock-playful__clock">
        <circle cx="17" cy="17" r="5" />
        <path d="M17 15.5v1.7l1 .625" />
        <circle className="la-folder-clock-playful__fx-time" pathLength={1} cx="17" cy="17" r="2.2" strokeWidth={4.4} strokeLinecap="butt" />
      </g>
    </svg>
  )
}

export default FolderClockPlayfulIcon
