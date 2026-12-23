import { useId, type SVGProps } from 'react'

export interface UsbCPortIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fast charging: a cable plugs in from below and pushes the port up, bulges of power run up the cable and each one
// fills another third of it like a battery, until it is full and flashes a bolt. Then the cable is pulled out.
const css = `
.la-usb-c-port { overflow: visible; }
.la-usb-c-port .la-usb-c-port__fx-plug, .la-usb-c-port .la-usb-c-port__fx-live, .la-usb-c-port .la-usb-c-port__fx-pulse-a, .la-usb-c-port .la-usb-c-port__fx-pulse-b, .la-usb-c-port .la-usb-c-port__fx-pulse-c, .la-usb-c-port .la-usb-c-port__fx-charge { opacity: 0; }
.la-usb-c-port:hover .la-usb-c-port__port, .la-usb-c-port.la-on .la-usb-c-port__port { animation: la-usb-c-port-port 1.4s both; }
.la-usb-c-port:hover .la-usb-c-port__fx-plug, .la-usb-c-port.la-on .la-usb-c-port__fx-plug { animation: la-usb-c-port-plug 1.4s both; }
.la-usb-c-port:hover .la-usb-c-port__bar, .la-usb-c-port.la-on .la-usb-c-port__bar { animation: la-usb-c-port-bar 1.4s both; }
.la-usb-c-port:hover .la-usb-c-port__fx-charge, .la-usb-c-port.la-on .la-usb-c-port__fx-charge { animation: la-usb-c-port-charge 1.4s both; }
.la-usb-c-port:hover .la-usb-c-port__fx-live, .la-usb-c-port.la-on .la-usb-c-port__fx-live { animation: la-usb-c-port-live 1.4s both; }
.la-usb-c-port:hover .la-usb-c-port__fx-pulse-a, .la-usb-c-port.la-on .la-usb-c-port__fx-pulse-a { animation: la-usb-c-port-pulse-a 1.4s both; }
.la-usb-c-port:hover .la-usb-c-port__fx-pulse-b, .la-usb-c-port.la-on .la-usb-c-port__fx-pulse-b { animation: la-usb-c-port-pulse-b 1.4s both; }
.la-usb-c-port:hover .la-usb-c-port__fx-pulse-c, .la-usb-c-port.la-on .la-usb-c-port__fx-pulse-c { animation: la-usb-c-port-pulse-c 1.4s both; }
@keyframes la-usb-c-port-port {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24%, 80% { transform: translateY(-5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93%, 100% { transform: none; }
}
@keyframes la-usb-c-port-plug {
  0% { opacity: 0; transform: translateY(9px); animation-timing-function: steps(1, end); }
  2% { opacity: 1; transform: translateY(9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24%, 79% { opacity: 1; transform: translateY(-5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  91% { opacity: 1; transform: translateY(9px); animation-timing-function: steps(1, end); }
  92%, 100% { opacity: 0; transform: translateY(9px); }
}
@keyframes la-usb-c-port-bar {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  24% { opacity: 0; animation-timing-function: steps(1, end); }
  79% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-usb-c-port-charge {
  0% { opacity: 0; transform: translateX(-22px); animation-timing-function: steps(1, end); }
  34% { opacity: 1; transform: translateX(-22px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39%, 44% { opacity: 1; transform: translateX(-15px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49%, 54% { opacity: 1; transform: translateX(-8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  62%, 100% { opacity: 0; transform: none; }
}
@keyframes la-usb-c-port-live {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  62% { opacity: 1; animation-timing-function: steps(1, end); }
  66% { opacity: 0; animation-timing-function: steps(1, end); }
  70% { opacity: 1; animation-timing-function: steps(1, end); }
  79% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-usb-c-port-pulse-a {
  0% { opacity: 0; transform: translateY(8px); animation-timing-function: steps(1, end); }
  24% { opacity: 1; transform: translateY(8px); animation-timing-function: linear; }
  34% { opacity: 1; transform: translateY(-1px); animation-timing-function: steps(1, end); }
  34.1%, 100% { opacity: 0; transform: translateY(-1px); }
}
@keyframes la-usb-c-port-pulse-b {
  0% { opacity: 0; transform: translateY(8px); animation-timing-function: steps(1, end); }
  34% { opacity: 1; transform: translateY(8px); animation-timing-function: linear; }
  44% { opacity: 1; transform: translateY(-1px); animation-timing-function: steps(1, end); }
  44.1%, 100% { opacity: 0; transform: translateY(-1px); }
}
@keyframes la-usb-c-port-pulse-c {
  0% { opacity: 0; transform: translateY(8px); animation-timing-function: steps(1, end); }
  44% { opacity: 1; transform: translateY(8px); animation-timing-function: linear; }
  54% { opacity: 1; transform: translateY(-1px); animation-timing-function: steps(1, end); }
  54.1%, 100% { opacity: 0; transform: translateY(-1px); }
}
@media (prefers-reduced-motion: reduce) { .la-usb-c-port .la-usb-c-port__port, .la-usb-c-port .la-usb-c-port__fx-plug, .la-usb-c-port .la-usb-c-port__bar, .la-usb-c-port .la-usb-c-port__fx-charge, .la-usb-c-port .la-usb-c-port__fx-live, .la-usb-c-port .la-usb-c-port__fx-pulse-a, .la-usb-c-port .la-usb-c-port__fx-pulse-b, .la-usb-c-port .la-usb-c-port__fx-pulse-c { animation: none !important; } }
`

export function UsbCPortIcon({ size = 24, animate, className, ...props }: UsbCPortIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const boltId = `la-usb-c-port-bolt-${uid}`
  const pillId = `la-usb-c-port-pill-${uid}`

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
      className={`la-usb-c-port${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={boltId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path fill="black" stroke="black" strokeWidth={.8} d="m13.6 8.9-5 3.6h3l-1.2 2.6 5-3.6h-3z" />
        </mask>
        <clipPath id={pillId}>
          <rect x="2" y="8" width="20" height="8" rx="4" />
        </clipPath>
      </defs>
      <g className="la-usb-c-port__port">
        <path className="la-usb-c-port__bar" d="M6 12h12" />
        <rect x="2" y="8" width="20" height="8" rx="4" />
        <g clipPath={`url(#${pillId})`}>
          <rect className="la-usb-c-port__fx-charge" x="1" y="7" width="22" height="10" fill="currentColor" stroke="none" />
        </g>
        <rect className="la-usb-c-port__fx-live" x="2" y="8" width="20" height="8" rx="4" fill="currentColor" mask={`url(#${boltId})`} />
      </g>
      {/* the plug, its cable and the power that runs up it */}
      <path className="la-usb-c-port__fx-plug" fill="currentColor" stroke="none" d="M9.2 16.4h5.6v2.2H16v3.6a1.8 1.8 0 0 1-1.8 1.8H9.8A1.8 1.8 0 0 1 8 22.2v-3.6h1.2z" />
      <path className="la-usb-c-port__fx-plug" d="M12 24v5" />
      <circle className="la-usb-c-port__fx-pulse-a" cx="12" cy="20" r="2.3" fill="currentColor" stroke="none" />
      <circle className="la-usb-c-port__fx-pulse-b" cx="12" cy="20" r="2.3" fill="currentColor" stroke="none" />
      <circle className="la-usb-c-port__fx-pulse-c" cx="12" cy="20" r="2.3" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default UsbCPortIcon
