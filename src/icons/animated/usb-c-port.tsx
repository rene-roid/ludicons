import { type SVGProps } from 'react'

export interface UsbCPortIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Plugged in: a cable comes up to the port and its contact swells until the whole port is charged; it drains back to
// the contact as the cable is taken away.
const css = `
.la-usb-c-port .la-usb-c-port__fx-plug { transform-box: view-box; transform-origin: 12px 24px; }
.la-usb-c-port .la-usb-c-port__fx-plug { opacity: 0; }
.la-usb-c-port:hover .la-usb-c-port__contact, .la-usb-c-port.la-on .la-usb-c-port__contact { animation: la-usb-c-port-contact 0.95s both; }
.la-usb-c-port:hover .la-usb-c-port__fx-plug, .la-usb-c-port.la-on .la-usb-c-port__fx-plug { animation: la-usb-c-port-fx-plug 0.95s both; }
@keyframes la-usb-c-port-contact {
  0%, 17.89% { stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  42.11%, 56.84% { stroke-width: 6.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.53%, 100% { stroke-width: 2px; }
}
@keyframes la-usb-c-port-fx-plug {
  0% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.05%, 58.95% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.42%, 100% { opacity: 1; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-usb-c-port .la-usb-c-port__contact, .la-usb-c-port .la-usb-c-port__fx-plug { animation: none !important; } }
`

export function UsbCPortIcon({ size = 24, animate, className, ...props }: UsbCPortIconProps) {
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
      <rect x="2" y="8" width="20" height="8" rx="4" />
      <path className="la-usb-c-port__contact" d="M6 12h12" />
      <path className="la-usb-c-port__fx-plug" fill="currentColor" stroke="none" d="M9.6 17.6h4.8v1.7h1v3.2a1.5 1.5 0 0 1-1.5 1.5h-3.8a1.5 1.5 0 0 1-1.5-1.5v-3.2h1z" />
    </svg>
  )
}

export default UsbCPortIcon
