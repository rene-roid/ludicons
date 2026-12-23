import type { SVGProps } from 'react'

export interface MopedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Off on a delivery: it rolls back, twists the throttle and shoots out of the frame with its front wheel light,
// leaving a puff of exhaust behind; then it rides back in from the other side and brakes, nose diving over the
// front wheel, and settles back on its rear wheel.
const css = `
.la-moped { overflow: visible; }
.la-moped__ride { transform-box: view-box; transform-origin: 5px 17px; }
.la-moped__brake { transform-box: view-box; transform-origin: 19px 17px; }
.la-moped__fx-puff { opacity: 0; }
.la-moped:hover .la-moped__ride, .la-moped.la-on .la-moped__ride { animation: la-moped-ride 1.2s both; }
.la-moped:hover .la-moped__brake, .la-moped.la-on .la-moped__brake { animation: la-moped-brake 1.2s both; }
.la-moped:hover .la-moped__fx-puff, .la-moped.la-on .la-moped__fx-puff { animation: la-moped-puff 1.2s both; }
@keyframes la-moped-ride {
  0% { transform: none; opacity: 1; animation-timing-function: ease-in-out; }
  14% { transform: translateX(-1.8px); opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  26% { transform: translateX(6px) rotate(-12deg); opacity: 1; animation-timing-function: linear; }
  36% { transform: translateX(22px) rotate(-8deg); opacity: 0; animation-timing-function: steps(1, end); }
  44% { transform: translateX(-24px); opacity: 0; animation-timing-function: linear; }
  54% { transform: translateX(-9px); opacity: 1; animation-timing-function: cubic-bezier(.2, .7, .5, 1); }
  68%, 78% { transform: translateX(1.2px); opacity: 1; animation-timing-function: ease-in-out; }
  100% { transform: none; opacity: 1; }
}
@keyframes la-moped-brake {
  0%, 58% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  70%, 76% { transform: rotate(13deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-moped-puff {
  0%, 27% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .8; animation-timing-function: ease-out; }
  27.1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .8; animation-timing-function: ease-out; }
  36% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  46% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.85; }
  46.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.85; }
}
@media (prefers-reduced-motion: reduce) { .la-moped .la-moped__ride, .la-moped .la-moped__brake, .la-moped .la-moped__fx-puff { animation: none !important; } }
`

export function MopedIcon({ size = 24, animate, className, ...props }: MopedIconProps) {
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
      className={`la-moped${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-moped__ride">
        <g className="la-moped__brake">
          <path d="m18.16 14.12-2.927-8.447A1 1 0 0 0 14.288 5H13" />
          <path d="M19 10a7 7 0 0 0-6.928 6" />
          <path d="M2 10h5.5a3 3 0 0 1 2.747 1.795l1.669 3.803A1 1 0 0 1 11.01 17H8" />
          <circle cx="19" cy="17" r="3" />
          <circle cx="5" cy="17" r="3" />
        </g>
      </g>
      {/* exhaust left hanging in the air as it shoots off: only exists while it is away */}
      <path className="la-moped__fx-puff" pathLength={1} d="M8 19H4.5a2.8 2.8 0 1 1 2.6-3.8" />
    </svg>
  )
}

export default MopedIcon
