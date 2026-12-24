import { type SVGProps, useId } from 'react'

export interface MonitorSmartphoneIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sent to the phone: a picture comes up on the monitor, black with a white heart, and is swiped to the right, out of
// the screen and into the phone; the phone buzzes twice with it, and clears.
const css = `
.la-monitor-smartphone .la-monitor-smartphone__fx-big, .la-monitor-smartphone .la-monitor-smartphone__fx-small { opacity: 0; }
.la-monitor-smartphone:hover .la-monitor-smartphone__fx-big, .la-monitor-smartphone.la-on .la-monitor-smartphone__fx-big { animation: la-monitor-smartphone-send 1.25s both; }
.la-monitor-smartphone:hover .la-monitor-smartphone__fx-small, .la-monitor-smartphone.la-on .la-monitor-smartphone__fx-small { animation: la-monitor-smartphone-receive 1.25s both; }
.la-monitor-smartphone:hover .la-monitor-smartphone__phone, .la-monitor-smartphone.la-on .la-monitor-smartphone__phone { animation: la-monitor-smartphone-buzz 1.25s both; }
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
@keyframes la-monitor-smartphone-buzz {
  0% { transform: none; animation-timing-function: linear; }
  55.2% { transform: none; animation-timing-function: linear; }
  56% { transform: translate(-1px, 0px); animation-timing-function: linear; }
  58.4% { transform: translate(1px, 0px); animation-timing-function: linear; }
  60.8% { transform: translate(-1px, 0px); animation-timing-function: linear; }
  63.2% { transform: translate(1px, 0px); animation-timing-function: linear; }
  65.6% { transform: none; animation-timing-function: linear; }
  68.8% { transform: none; animation-timing-function: linear; }
  69.6% { transform: translate(-1px, 0px); animation-timing-function: linear; }
  72% { transform: translate(1px, 0px); animation-timing-function: linear; }
  74.4% { transform: translate(-1px, 0px); animation-timing-function: linear; }
  76.8% { transform: translate(1px, 0px); animation-timing-function: linear; }
  79.2%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-smartphone .la-monitor-smartphone__fx-big, .la-monitor-smartphone .la-monitor-smartphone__fx-small, .la-monitor-smartphone .la-monitor-smartphone__phone { animation: none !important; } }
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
        <path className="la-monitor-smartphone__fx-big" fill="currentColor" stroke="none" fillRule="evenodd" d="M2 3h16v11H2zM8.6 11.6C7.6 10.9 4.8 9 4.8 7.1A2.02 2.02 0 0 1 8.6 6.7A2.02 2.02 0 0 1 12.4 7.1C12.4 9 9.6 10.9 8.6 11.6z" />
      </g>
      <path d="M10 14v4" />
      <path d="M18 5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h7" />
      <path d="M7 18h4" />
      <g className="la-monitor-smartphone__phone">
        <g clipPath={`url(#la-monitor-smartphone-phone-${uid})`}>
          <path className="la-monitor-smartphone__fx-small" fill="currentColor" stroke="none" fillRule="evenodd" d="M15 9h7v12h-7zM18.5 16.78C17.88 16.35 16.14 15.17 16.14 13.99A1.25 1.25 0 0 1 18.5 13.75A1.25 1.25 0 0 1 20.86 13.99C20.86 15.17 19.12 16.35 18.5 16.78z" />
        </g>
        <rect x="15" y="9" width="7" height="12" rx="2" />
      </g>
    </svg>
  )
}

export default MonitorSmartphoneIcon
