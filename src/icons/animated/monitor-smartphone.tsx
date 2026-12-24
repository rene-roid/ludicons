import { type SVGProps, useId } from 'react'

export interface MonitorSmartphoneIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sent to the phone: a page comes up on the monitor, black with two white lines of text, and is swiped to the right, out of
// the screen and into the phone; it stays there for a beat and runs out below.
const css = `
.la-monitor-smartphone .la-monitor-smartphone__fx-big, .la-monitor-smartphone .la-monitor-smartphone__fx-small { opacity: 0; }
.la-monitor-smartphone:hover .la-monitor-smartphone__fx-big, .la-monitor-smartphone.la-on .la-monitor-smartphone__fx-big { animation: la-monitor-smartphone-send 1.1s both; }
.la-monitor-smartphone:hover .la-monitor-smartphone__fx-small, .la-monitor-smartphone.la-on .la-monitor-smartphone__fx-small { animation: la-monitor-smartphone-receive 1.1s both; }
@keyframes la-monitor-smartphone-send {
  0% { opacity: 1; transform: translate(0px, -12px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.6% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  32% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  51.2% { opacity: 1; transform: translate(17px, 0px); animation-timing-function: steps(1, end); }
  52.8%, 100% { opacity: 0; transform: translate(17px, 0px); }
}
@keyframes la-monitor-smartphone-receive {
  0% { opacity: 0; transform: translate(-9px, 0px); animation-timing-function: steps(1, end); }
  32% { opacity: 1; transform: translate(-9px, 0px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  51.2% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  80.8% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.2%, 100% { opacity: 1; transform: translate(0px, 14px); }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-smartphone .la-monitor-smartphone__fx-big, .la-monitor-smartphone .la-monitor-smartphone__fx-small { animation: none !important; } }
`

export function MonitorSmartphoneIcon({ size = 24, animate, className, ...props }: MonitorSmartphoneIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-monitor-smartphone${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-monitor-smartphone-screen-${uid}`}>
          <path d="M4 3h12a2 2 0 0 1 2 2v2.6h-2.6a2 2 0 0 0-1.8 1.8V14H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
        </clipPath>
        <clipPath id={`la-monitor-smartphone-phone-${uid}`}>
          <rect x="15" y="9" width="7" height="12" rx="2" />
        </clipPath>
      </defs>
      <g clipPath={`url(#la-monitor-smartphone-screen-${uid})`}>
        <path className="la-monitor-smartphone__fx-big" fill="currentColor" stroke="none" fillRule="evenodd" d="M2 3h16v11H2zM5.9 6.1h5.2a.9.9 0 0 1 0 1.8H5.9a.9.9 0 0 1 0-1.8zM5.9 9.5h2.4a.9.9 0 0 1 0 1.8H5.9a.9.9 0 0 1 0-1.8z" />
      </g>
      <path d="M10 14v4" />
      <path d="M18 5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h7" />
      <path d="M7 18h4" />
      <g>
        <g clipPath={`url(#la-monitor-smartphone-phone-${uid})`}>
          <path className="la-monitor-smartphone__fx-small" fill="currentColor" stroke="none" fillRule="evenodd" d="M15 9h7v12h-7zM17.5 12.6h2a.8.8 0 0 1 0 1.6h-2a.8.8 0 0 1 0-1.6zM17.5 15.6h.8a.8.8 0 0 1 0 1.6h-.8a.8.8 0 0 1 0-1.6z" />
        </g>
        <rect x="15" y="9" width="7" height="12" rx="2" />
      </g>
    </svg>
  )
}

export default MonitorSmartphoneIcon
