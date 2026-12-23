import { useId } from 'react'
import type { SVGProps } from 'react'

export interface FaucetIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Turning on the tap: the handle is twisted open, water rushes through the pipe from the wall and fills it solid,
// gushes out of the spout and splashes, then the handle is twisted shut, the pipe runs dry and one last drop falls.
const css = `
.la-faucet { overflow: visible; }
.la-faucet .la-faucet__handle { transform-box: view-box; transform-origin: 12px 6px; }
.la-faucet .la-faucet__fx-water, .la-faucet .la-faucet__fx-stream, .la-faucet .la-faucet__fx-splash, .la-faucet .la-faucet__fx-drop { opacity: 0; }
.la-faucet .la-faucet__level { transform: translateX(24px); }
.la-faucet:hover .la-faucet__handle, .la-faucet.la-on .la-faucet__handle { animation: la-faucet-handle 1.3s both; }
.la-faucet:hover .la-faucet__fx-water, .la-faucet.la-on .la-faucet__fx-water { animation: la-faucet-water 1.3s both; }
.la-faucet:hover .la-faucet__level, .la-faucet.la-on .la-faucet__level { animation: la-faucet-level 1.3s both; }
.la-faucet:hover .la-faucet__fx-stream, .la-faucet.la-on .la-faucet__fx-stream { animation: la-faucet-stream 1.3s both; }
.la-faucet:hover .la-faucet__fx-splash, .la-faucet.la-on .la-faucet__fx-splash { animation: la-faucet-splash 1.3s both; }
.la-faucet:hover .la-faucet__fx-drop, .la-faucet.la-on .la-faucet__fx-drop { animation: la-faucet-drop 1.3s both; }
@keyframes la-faucet-handle {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14% { transform: rotate(-20deg); animation-timing-function: linear; }
  54% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68%, 100% { transform: none; }
}
@keyframes la-faucet-water {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10% { opacity: 1; animation-timing-function: steps(1, end); }
  82%, 100% { opacity: 0; }
}
@keyframes la-faucet-level {
  0%, 10% { transform: translateX(24px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27% { transform: none; animation-timing-function: linear; }
  62% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80%, 99.9% { transform: translateX(-24px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-faucet-stream {
  0% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  26% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  72% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -.96; animation-timing-function: steps(1, end); }
  82.1%, 100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -.96; }
}
@keyframes la-faucet-splash {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  36% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  44% { opacity: 1; transform: translateY(-1.4px); animation-timing-function: steps(1, end); }
  52% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  60% { opacity: 1; transform: translateY(-1.4px); animation-timing-function: steps(1, end); }
  68% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  76% { opacity: 1; transform: translateY(-1.4px); animation-timing-function: steps(1, end); }
  82%, 100% { opacity: 0; transform: none; }
}
@keyframes la-faucet-drop {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  84% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  97% { opacity: 1; transform: translateY(5px); animation-timing-function: steps(1, end); }
  97.1%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-faucet .la-faucet__handle, .la-faucet .la-faucet__fx-water, .la-faucet .la-faucet__level, .la-faucet .la-faucet__fx-stream, .la-faucet .la-faucet__fx-splash, .la-faucet .la-faucet__fx-drop { animation: none !important; } }
`

export function FaucetIcon({ size = 24, animate, className, ...props }: FaucetIconProps) {
  const id = `la-faucet-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-faucet${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-level`}><rect className="la-faucet__level" x="0" y="8" width="24" height="14" /></clipPath>
      </defs>
      <g className="la-faucet__handle">
        <path d="M10.083 5.428 5.57 4.083a2 2 0 1 0 .001 3.834l4.512-1.345" />
        <path d="m13.917 5.428 4.511-1.345a2 2 0 1 1 0 3.834l-4.51-1.345" />
        <circle cx="12" cy="6" r="2" />
      </g>
      <path d="M12 8v3" />
      <path d="M18 17v-4.006" />
      <path d="M22 11v8" />
      <path d="M22 12h-3a1 1 0 0 0-1 .994h-2.539a4 4 0 0 0-6.915-.012L7 13a5 5 0 0 0-5 5v1a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-1a1 1 0 0 1 .995-1l1.552.018a4 4 0 0 0 6.907 0L18 17a1 1 0 0 0 1 1h3" />
      <g clipPath={`url(#${id}-level)`}>
        <path className="la-faucet__fx-water" fill="currentColor" d="M22 12h-3a1 1 0 0 0-1 .994h-2.539a4 4 0 0 0-6.915-.012L7 13a5 5 0 0 0-5 5v1a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-1a1 1 0 0 1 .995-1l1.552.018a4 4 0 0 0 6.907 0L18 17a1 1 0 0 0 1 1h3" />
      </g>
      <path className="la-faucet__fx-stream" pathLength={1} strokeWidth={3} d="M4 21v7" />
      <path className="la-faucet__fx-splash" d="M.4 27.4l-1.2-1.2M7.6 27.4l1.2-1.2" />
      <path className="la-faucet__fx-drop" fill="currentColor" stroke="none" d="M4 21.4c1 1.4 1.7 2.2 1.7 3.2a1.7 1.7 0 0 1-3.4 0c0-1 .7-1.8 1.7-3.2z" />
    </svg>
  )
}

export default FaucetIcon
