import { useId, type SVGProps } from 'react'

export interface PopsicleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Melting in the sun: the ice inside, frozen solid, sinks away as it melts and runs out in two fat drips; the first drop
// lets go and splats into a puddle, the second makes the puddle spread, and then it dries up.
const css = `
.la-popsicle .la-popsicle__fx-ooze-1, .la-popsicle .la-popsicle__fx-ooze-2, .la-popsicle .la-popsicle__fx-drop-1, .la-popsicle .la-popsicle__fx-drop-2, .la-popsicle .la-popsicle__fx-puddle, .la-popsicle .la-popsicle__fx-ice { opacity: 0; }
.la-popsicle .la-popsicle__fx-drop-1, .la-popsicle .la-popsicle__fx-drop-2 { transform-box: view-box; transform-origin: 0 0; }
.la-popsicle:hover .la-popsicle__fx-ooze-1, .la-popsicle.la-on .la-popsicle__fx-ooze-1 { animation: la-popsicle-fx-ooze-1 1.2s both; }
.la-popsicle:hover .la-popsicle__fx-ooze-2, .la-popsicle.la-on .la-popsicle__fx-ooze-2 { animation: la-popsicle-fx-ooze-2 1.2s both; }
.la-popsicle:hover .la-popsicle__fx-drop-1, .la-popsicle.la-on .la-popsicle__fx-drop-1 { animation: la-popsicle-fx-drop-1 1.2s both; }
.la-popsicle:hover .la-popsicle__fx-drop-2, .la-popsicle.la-on .la-popsicle__fx-drop-2 { animation: la-popsicle-fx-drop-2 1.2s both; }
.la-popsicle:hover .la-popsicle__fx-puddle, .la-popsicle.la-on .la-popsicle__fx-puddle { animation: la-popsicle-fx-puddle 1.2s both; }
.la-popsicle:hover .la-popsicle__fx-ice, .la-popsicle.la-on .la-popsicle__fx-ice { animation: la-popsicle-fx-ice 1.2s both; }
@keyframes la-popsicle-fx-ooze-1 {
  0% { opacity: 0; stroke-dasharray: .01 2; animation-timing-function: steps(1, end); }
  2% { opacity: 1; stroke-dasharray: .01 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  24% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34% { opacity: 1; stroke-dasharray: .01 2; animation-timing-function: steps(1, end); }
  34.1% { opacity: 0; stroke-dasharray: .01 2; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: .01 2; }
}
@keyframes la-popsicle-fx-ooze-2 {
  0% { opacity: 0; stroke-dasharray: .01 2; animation-timing-function: steps(1, end); }
  16% { opacity: 1; stroke-dasharray: .01 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  44% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56% { opacity: 1; stroke-dasharray: .01 2; animation-timing-function: steps(1, end); }
  56.1% { opacity: 0; stroke-dasharray: .01 2; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: .01 2; }
}
@keyframes la-popsicle-fx-drop-1 {
  0% { opacity: 0; transform: translate(8px, 19px); animation-timing-function: steps(1, end); }
  24% { opacity: 1; transform: translate(8px, 19px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36% { opacity: 1; transform: translate(8px, 20.4px); animation-timing-function: steps(1, end); }
  36.1% { opacity: 0; transform: translate(8px, 20.4px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(8px, 20.4px); }
}
@keyframes la-popsicle-fx-drop-2 {
  0% { opacity: 0; transform: translate(4px, 16.6px); animation-timing-function: steps(1, end); }
  44% { opacity: 1; transform: translate(4px, 16.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60% { opacity: 1; transform: translate(4px, 20.4px); animation-timing-function: steps(1, end); }
  60.1% { opacity: 0; transform: translate(4px, 20.4px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(4px, 20.4px); }
}
@keyframes la-popsicle-fx-puddle {
  0% { opacity: 0; stroke-dasharray: 0.01 3; stroke-dashoffset: -0.7; animation-timing-function: steps(1, end); }
  36% { opacity: 1; stroke-dasharray: 0.01 3; stroke-dashoffset: -0.7; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46% { opacity: 1; stroke-dasharray: 0.63 3; stroke-dashoffset: -0.42; animation-timing-function: steps(1, end); }
  60% { opacity: 1; stroke-dasharray: 0.63 3; stroke-dashoffset: -0.42; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  80% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  91% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: -0.5; animation-timing-function: steps(1, end); }
  91.1% { opacity: 0; stroke-dasharray: 0.02 3; stroke-dashoffset: -0.5; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 0.02 3; stroke-dashoffset: -0.5; }
}
@keyframes la-popsicle-fx-ice {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  4% { opacity: 1; transform: none; animation-timing-function: linear; }
  14% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .7, 1); }
  66% { opacity: 1; transform: translateY(18.5px); animation-timing-function: steps(1, end); }
  66.1% { opacity: 0; transform: translateY(18.5px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translateY(18.5px); }
}
@media (prefers-reduced-motion: reduce) { .la-popsicle .la-popsicle__fx-ooze-1, .la-popsicle .la-popsicle__fx-ooze-2, .la-popsicle .la-popsicle__fx-drop-1, .la-popsicle .la-popsicle__fx-drop-2, .la-popsicle .la-popsicle__fx-puddle, .la-popsicle .la-popsicle__fx-ice { animation: none !important; } }
`

export function PopsicleIcon({ size = 24, animate, className, ...props }: PopsicleIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-popsicle${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`popsicle-ice-${id}`}>
          <path d="M18.6 14.4c.8-.8.8-2 0-2.8l-8.1-8.1a4.95 4.95 0 1 0-7.1 7.1l8.1 8.1c.9.7 2.1.7 2.9-.1Z" />
        </clipPath>
      </defs>
      <path className="la-popsicle__fx-ooze-1" pathLength={1} strokeWidth={3} d="M8 15.2v4" />
      <path className="la-popsicle__fx-ooze-2" pathLength={1} strokeWidth={3} d="M4 11.2v5.4" />
      <path className="la-popsicle__fx-drop-1" fill="currentColor" stroke="none" d="M0-3.2C1.3-1.6 1.9-.7 1.9.3a1.9 1.9 0 0 1-3.8 0C-1.9-.7-1.3-1.6 0-3.2z" />
      <path className="la-popsicle__fx-drop-2" fill="currentColor" stroke="none" d="M0-3.2C1.3-1.6 1.9-.7 1.9.3a1.9 1.9 0 0 1-3.8 0C-1.9-.7-1.3-1.6 0-3.2z" />
      <path className="la-popsicle__fx-puddle" pathLength={1} d="M2 22h9.5" />
      <g clipPath={`url(#popsicle-ice-${id})`}>
        <path className="la-popsicle__fx-ice" fill="currentColor" stroke="none" d="M0 1h24v20H0z" />
      </g>
      <path d="M18.6 14.4c.8-.8.8-2 0-2.8l-8.1-8.1a4.95 4.95 0 1 0-7.1 7.1l8.1 8.1c.9.7 2.1.7 2.9-.1Z" />
      <path d="m22 22-5.5-5.5" />
    </svg>
  )
}

export default PopsicleIcon
