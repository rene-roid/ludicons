import { useId, type SVGProps } from 'react'

export interface EthernetPortIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Plugged in: a network plug slides up into the port and clicks home, filling it solid, then traffic runs along its
// contacts, blinking across from left to right twice, and the plug drops out again.
const css = `
.la-ethernet-port .la-ethernet-port__fx-plug, .la-ethernet-port .la-ethernet-port__fx-body { opacity: 0; }
.la-ethernet-port:hover .la-ethernet-port__pins, .la-ethernet-port.la-on .la-ethernet-port__pins { animation: la-ethernet-port-run-pins 1.2s both; }
.la-ethernet-port:hover .la-ethernet-port__fx-plug, .la-ethernet-port.la-on .la-ethernet-port__fx-plug { animation: la-ethernet-port-plug 1.2s both; }
.la-ethernet-port:hover .la-ethernet-port__fx-body, .la-ethernet-port.la-on .la-ethernet-port__fx-body { animation: la-ethernet-port-body 1.2s both; }
.la-ethernet-port:hover .la-ethernet-port__s1, .la-ethernet-port.la-on .la-ethernet-port__s1 { animation: la-ethernet-port-run-s1 1.2s both; }
.la-ethernet-port:hover .la-ethernet-port__s2, .la-ethernet-port.la-on .la-ethernet-port__s2 { animation: la-ethernet-port-run-s2 1.2s both; }
.la-ethernet-port:hover .la-ethernet-port__s3, .la-ethernet-port.la-on .la-ethernet-port__s3 { animation: la-ethernet-port-run-s3 1.2s both; }
.la-ethernet-port:hover .la-ethernet-port__s4, .la-ethernet-port.la-on .la-ethernet-port__s4 { animation: la-ethernet-port-run-s4 1.2s both; }
@keyframes la-ethernet-port-run-pins {
  0% { opacity:1; animation-timing-function: steps(1, end); }
  17% { opacity:0; animation-timing-function: steps(1, end); }
  84%, 100% { opacity:1; }
}
@keyframes la-ethernet-port-plug {
  0% { opacity:0; transform:translateY(15px); animation-timing-function: steps(1, end); }
  3% { opacity:1; transform:translateY(15px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20%, 80% { opacity:1; transform:none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  95.9% { opacity:1; transform:translateY(15px); animation-timing-function: steps(1, end); }
  96% { opacity:0; transform:translateY(15px); animation-timing-function: steps(1, end); }
  100% { opacity:0; transform:translateY(15px); }
}
@keyframes la-ethernet-port-body {
  0% { opacity:0; animation-timing-function: steps(1, end); }
  3% { opacity:1; animation-timing-function: steps(1, end); }
  96%, 100% { opacity:0; }
}
@keyframes la-ethernet-port-run-s1 {
  0% { opacity:1; animation-timing-function: steps(1, end); }
  30% { opacity:0; animation-timing-function: steps(1, end); }
  40% { opacity:1; animation-timing-function: steps(1, end); }
  54% { opacity:0; animation-timing-function: steps(1, end); }
  64%, 100% { opacity:1; animation-timing-function: steps(1, end); }
}
@keyframes la-ethernet-port-run-s2 {
  0% { opacity:1; animation-timing-function: steps(1, end); }
  35% { opacity:0; animation-timing-function: steps(1, end); }
  45% { opacity:1; animation-timing-function: steps(1, end); }
  59% { opacity:0; animation-timing-function: steps(1, end); }
  69%, 100% { opacity:1; animation-timing-function: steps(1, end); }
}
@keyframes la-ethernet-port-run-s3 {
  0% { opacity:1; animation-timing-function: steps(1, end); }
  40% { opacity:0; animation-timing-function: steps(1, end); }
  50% { opacity:1; animation-timing-function: steps(1, end); }
  64% { opacity:0; animation-timing-function: steps(1, end); }
  74%, 100% { opacity:1; animation-timing-function: steps(1, end); }
}
@keyframes la-ethernet-port-run-s4 {
  0% { opacity:1; animation-timing-function: steps(1, end); }
  45% { opacity:0; animation-timing-function: steps(1, end); }
  55% { opacity:1; animation-timing-function: steps(1, end); }
  69% { opacity:0; animation-timing-function: steps(1, end); }
  79%, 100% { opacity:1; animation-timing-function: steps(1, end); }
}
@media (prefers-reduced-motion: reduce) { .la-ethernet-port .la-ethernet-port__pins, .la-ethernet-port .la-ethernet-port__fx-plug, .la-ethernet-port .la-ethernet-port__fx-body, .la-ethernet-port .la-ethernet-port__s1, .la-ethernet-port .la-ethernet-port__s2, .la-ethernet-port .la-ethernet-port__s3, .la-ethernet-port .la-ethernet-port__s4 { animation: none !important; } }
`

export function EthernetPortIcon({ size = 24, animate, className, ...props }: EthernetPortIconProps) {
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
      className={`la-ethernet-port${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${uid}-port`}>
          <path d="M19 17a2 2 0 0 0-1.765 1.059l-.47.882A2 2 0 0 1 15 20H9a2 2 0 0 1-1.765-1.059l-.47-.882A2 2 0 0 0 5 17H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2z" />
        </clipPath>
        <mask id={`${uid}-contacts`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-ethernet-port__s1" d="M6 8.5v3" />
            <path className="la-ethernet-port__s2" d="M10 8.5v3" />
            <path className="la-ethernet-port__s3" d="M14 8.5v3" />
            <path className="la-ethernet-port__s4" d="M18 8.5v3" />
          </g>
        </mask>
      </defs>
      <g className="la-ethernet-port__pins">
        <path d="M10 8v1" />
        <path d="M14 8v1" />
        <path d="M18 8v1" />
        <path d="M6 8v1" />
      </g>
      {/* the plug, with its contacts cut out of it */}
      <g clipPath={`url(#${uid}-port)`}>
        <g className="la-ethernet-port__fx-plug">
          <path className="la-ethernet-port__fx-body" fill="currentColor" stroke="none" mask={`url(#${uid}-contacts)`} d="M2 4h20v13h-3a2 2 0 0 0-1.765 1.059L16 20H8l-1.235-1.941A2 2 0 0 0 5 17H2z" />
        </g>
      </g>
      <path d="M19 17a2 2 0 0 0-1.765 1.059l-.47.882A2 2 0 0 1 15 20H9a2 2 0 0 1-1.765-1.059l-.47-.882A2 2 0 0 0 5 17H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2z" />
    </svg>
  )
}

export default EthernetPortIcon
