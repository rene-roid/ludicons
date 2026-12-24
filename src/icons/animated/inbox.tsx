import { type SVGProps, useId } from 'react'

export interface InboxIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// New mail: a letter drops into the tray from above the frame and slides down behind its front; the tray dips
// under it and eases back.
const css = `
.la-inbox { overflow: visible; }
.la-inbox .la-inbox__fx-letter { opacity: 0; }
.la-inbox:hover .la-inbox__fx-letter, .la-inbox.la-on .la-inbox__fx-letter { animation: la-inbox-letter 0.95s both; }
.la-inbox:hover .la-inbox__tray, .la-inbox.la-on .la-inbox__tray { animation: la-inbox-tray 0.95s both; }
@keyframes la-inbox-letter {
  0% { opacity: 0; transform: translateY(-9px); animation-timing-function: linear; }
  7.37% { opacity: 1; transform: translateY(-8.5px); animation-timing-function: cubic-bezier(.35, .1, .8, .7); }
  31.58% { opacity: 1; transform: translateY(5.5px); animation-timing-function: cubic-bezier(.2, .4, .3, 1); }
  45.26% { opacity: 1; transform: translateY(7px); animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  68.42% { opacity: 1; transform: translateY(16px); animation-timing-function: steps(1, end); }
  69.47%, 100% { opacity: 0; }
}
@keyframes la-inbox-tray {
  0%, 58.95% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  72.63% { transform: translateY(1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.79%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-inbox .la-inbox__fx-letter, .la-inbox .la-inbox__tray { animation: none !important; } }
`

export function InboxIcon({ size = 24, animate, className, ...props }: InboxIconProps) {
  const id = `la-inbox-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-inbox${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-slot`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <path d="M-6 11h14.5l2 3h3l2-3H30v25H-6z" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-flap`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <path d="m8.2 1.4 3.8 2.8 3.800-2.800" stroke="#000" strokeWidth={1.3} />
        </mask>
      </defs>
      <g className="la-inbox__tray">
        <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
        <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11" />
      </g>
      <g mask={`url(#${id}-slot)`}>
        <rect className="la-inbox__fx-letter" mask={`url(#${id}-flap)`} x="7.5" y="0" width="9" height="6.5" rx="1" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default InboxIcon
