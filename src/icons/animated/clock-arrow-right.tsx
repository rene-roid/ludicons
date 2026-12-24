import { type SVGProps, useId } from 'react'

export interface ClockArrowRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Forward in time: the arrow draws back and pushes off the way it points, and that sends the long hand once round the
// dial, with a wedge of ink trailing behind it, which closes up and disappears as the hand comes to rest. Lucide
// draws both hands as one path, so two stand-ins take over while the long one turns.
const css = `
.la-clock-arrow-right .la-clock-arrow-right__fx-minute { transform-box: view-box; transform-origin: 12px 12px; opacity: 0; }
.la-clock-arrow-right .la-clock-arrow-right__fx-hour, .la-clock-arrow-right .la-clock-arrow-right__fx-ink { opacity: 0; }
.la-clock-arrow-right:hover .la-clock-arrow-right__hands, .la-clock-arrow-right.la-on .la-clock-arrow-right__hands { animation: la-clock-arrow-right-hands 1.18s both; }
.la-clock-arrow-right:hover .la-clock-arrow-right__fx-hour, .la-clock-arrow-right.la-on .la-clock-arrow-right__fx-hour { animation: la-clock-arrow-right-hour 1.18s both; }
.la-clock-arrow-right:hover .la-clock-arrow-right__fx-minute, .la-clock-arrow-right.la-on .la-clock-arrow-right__fx-minute { animation: la-clock-arrow-right-minute 1.18s both; }
.la-clock-arrow-right:hover .la-clock-arrow-right__fx-ink, .la-clock-arrow-right.la-on .la-clock-arrow-right__fx-ink { animation: la-clock-arrow-right-ink 1.18s both; }
.la-clock-arrow-right:hover .la-clock-arrow-right__arrow, .la-clock-arrow-right.la-on .la-clock-arrow-right__arrow { animation: la-clock-arrow-right-arrow 1.18s both; }
@keyframes la-clock-arrow-right-hands {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  13.64% { opacity: 0; animation-timing-function: steps(1, end); }
  83.22%, 100% { opacity: 1; }
}
@keyframes la-clock-arrow-right-hour {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  13.64% { opacity: 1; animation-timing-function: steps(1, end); }
  83.22%, 100% { opacity: 0; }
}
@keyframes la-clock-arrow-right-minute {
  0%, 13.56% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  13.64% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  83.05% { opacity: 1; transform: rotate(360deg); animation-timing-function: steps(1, end); }
  83.22%, 100% { opacity: 0; transform: none; }
}
@keyframes la-clock-arrow-right-ink {
  0%, 13.56% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  17.37% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  21.19% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  25% { opacity: 1; stroke-dasharray: 0.026 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  28.81% { opacity: 1; stroke-dasharray: 0.088 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  32.63% { opacity: 1; stroke-dasharray: 0.176 2.1; stroke-dashoffset: -0.008; animation-timing-function: linear; }
  36.44% { opacity: 1; stroke-dasharray: 0.283 2.1; stroke-dashoffset: -0.031; animation-timing-function: linear; }
  40.25% { opacity: 1; stroke-dasharray: 0.384 2.1; stroke-dashoffset: -0.073; animation-timing-function: linear; }
  44.07% { opacity: 1; stroke-dasharray: 0.442 2.1; stroke-dashoffset: -0.142; animation-timing-function: linear; }
  47.88% { opacity: 1; stroke-dasharray: 0.439 2.1; stroke-dashoffset: -0.246; animation-timing-function: linear; }
  51.69% { opacity: 1; stroke-dasharray: 0.381 2.1; stroke-dashoffset: -0.381; animation-timing-function: linear; }
  55.51% { opacity: 1; stroke-dasharray: 0.3 2.1; stroke-dashoffset: -0.522; animation-timing-function: linear; }
  59.32% { opacity: 1; stroke-dasharray: 0.223 2.1; stroke-dashoffset: -0.643; animation-timing-function: linear; }
  63.14% { opacity: 1; stroke-dasharray: 0.161 2.1; stroke-dashoffset: -0.739; animation-timing-function: linear; }
  66.95% { opacity: 1; stroke-dasharray: 0.113 2.1; stroke-dashoffset: -0.812; animation-timing-function: linear; }
  70.76% { opacity: 1; stroke-dasharray: 0.076 2.1; stroke-dashoffset: -0.867; animation-timing-function: linear; }
  74.58% { opacity: 1; stroke-dasharray: 0.045 2.1; stroke-dashoffset: -0.91; animation-timing-function: linear; }
  78.39% { opacity: 1; stroke-dasharray: 0.021 2.1; stroke-dashoffset: -0.941; animation-timing-function: linear; }
  82.2% { opacity: 1; stroke-dasharray: 0 2.1; stroke-dashoffset: -0.965; animation-timing-function: linear; }
  86.02% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: -0.981; animation-timing-function: linear; }
  89.83% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: -0.992; animation-timing-function: linear; }
  93.64% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: -1.01; animation-timing-function: linear; }
  97.46% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: -1.01; animation-timing-function: linear; }
  97.88%, 100% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: -1.01; }
}
@keyframes la-clock-arrow-right-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12.71% { transform: translate(-0.9px, 0px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  27.97% { transform: translate(1.2px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52.54%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-clock-arrow-right .la-clock-arrow-right__hands, .la-clock-arrow-right .la-clock-arrow-right__fx-hour, .la-clock-arrow-right .la-clock-arrow-right__fx-minute, .la-clock-arrow-right .la-clock-arrow-right__fx-ink, .la-clock-arrow-right .la-clock-arrow-right__arrow { animation: none !important; } }
`

export function ClockArrowRightIcon({ size = 24, animate, className, ...props }: ClockArrowRightIconProps) {
  const id = `la-clock-arrow-right-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-clock-arrow-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-dial`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle cx="12" cy="12" r="10" fill="#fff" stroke="none" />
          <g className="la-clock-arrow-right__arrow" stroke="#000" strokeWidth={5}>
            <path d="m18 15 3 3-3 3" />
            <path d="M21 18h-6" />
          </g>
        </mask>
      </defs>
      <path d="M13.85 21.83a10 10 0 1 1 8.07-8.566" />
      <g mask={`url(#${id}-dial)`}>
        <circle className="la-clock-arrow-right__fx-ink" cx="12" cy="12" r="7.5" strokeWidth={4} strokeLinecap="butt" pathLength={1} transform="matrix(0 -1 1 0 0 24)" />
      </g>
      <path className="la-clock-arrow-right__hands" d="M12 6v6l2.422 1.211" />
      <path className="la-clock-arrow-right__fx-hour" d="M12 12l2.422 1.211" />
      <path className="la-clock-arrow-right__fx-minute" d="M12 6v6" />
      <g className="la-clock-arrow-right__arrow">
        <path d="m18 15 3 3-3 3" />
        <path d="M21 18h-6" />
      </g>
    </svg>
  )
}

export default ClockArrowRightIcon
