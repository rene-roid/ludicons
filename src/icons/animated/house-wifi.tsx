import { type SVGProps, useId } from 'react'

export interface HouseWifiIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Online: night comes down over the house and the signal is gone with the light; then the router blinks in the dark
// and sends it out, the dot, the small wave, the big wave, white on black, and it reaches the attic, where the light
// goes on; and day breaks from the ground up, as in house.
const css = `
.la-house-wifi .la-house-wifi__fx-night { opacity: 0; transform: translate(0px, -21px); }
.la-house-wifi .la-house-wifi__fx-dot { opacity: 0; }
.la-house-wifi .la-house-wifi__fx-near { opacity: 0; }
.la-house-wifi .la-house-wifi__fx-far { opacity: 0; }
.la-house-wifi .la-house-wifi__fx-lamp { opacity: 0; }
.la-house-wifi:hover .la-house-wifi__fx-night, .la-house-wifi.la-on .la-house-wifi__fx-night { animation: la-house-wifi-night 1.3s both; }
.la-house-wifi:hover .la-house-wifi__fx-dot, .la-house-wifi.la-on .la-house-wifi__fx-dot { animation: la-house-wifi-dot-show 1.3s both; }
.la-house-wifi:hover .la-house-wifi__fx-near, .la-house-wifi.la-on .la-house-wifi__fx-near { animation: la-house-wifi-near-show 1.3s both; }
.la-house-wifi:hover .la-house-wifi__fx-far, .la-house-wifi.la-on .la-house-wifi__fx-far { animation: la-house-wifi-far-show 1.3s both; }
.la-house-wifi:hover .la-house-wifi__fx-lamp, .la-house-wifi.la-on .la-house-wifi__fx-lamp { animation: la-house-wifi-lamp-show 1.3s both; }
@keyframes la-house-wifi-night {
  0% { opacity: 1; transform: translate(0px, -21px); animation-timing-function: linear; }
  1.54% { opacity: 1; transform: translate(0px, -21px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.77% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  73.85% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.08%, 100% { opacity: 1; transform: translate(0px, -21px); }
}
@keyframes la-house-wifi-dot-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  25.38% { opacity: 1; animation-timing-function: steps(1, end); }
  41.54% { opacity: 0; animation-timing-function: steps(1, end); }
  47.69% { opacity: 1; animation-timing-function: steps(1, end); }
  95.38%, 100% { opacity: 0; }
}
@keyframes la-house-wifi-near-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  31.54% { opacity: 1; animation-timing-function: steps(1, end); }
  41.54% { opacity: 0; animation-timing-function: steps(1, end); }
  53.08% { opacity: 1; animation-timing-function: steps(1, end); }
  95.38%, 100% { opacity: 0; }
}
@keyframes la-house-wifi-far-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  58.46% { opacity: 1; animation-timing-function: steps(1, end); }
  95.38%, 100% { opacity: 0; }
}
@keyframes la-house-wifi-lamp-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  63.85% { opacity: 1; animation-timing-function: steps(1, end); }
  71.54%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-house-wifi .la-house-wifi__fx-night, .la-house-wifi .la-house-wifi__fx-dot, .la-house-wifi .la-house-wifi__fx-near, .la-house-wifi .la-house-wifi__fx-far, .la-house-wifi .la-house-wifi__fx-lamp { animation: none !important; } }
`

export function HouseWifiIcon({ size = 24, animate, className, ...props }: HouseWifiIconProps) {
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
      className={`la-house-wifi${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-house-wifi-house-${uid}`}>
          <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        </clipPath>
        <mask id={`la-house-wifi-lit-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <g stroke="#000">
            <path className="la-house-wifi__fx-dot" d="M12 17h.01" />
            <path className="la-house-wifi__fx-near" d="M9.5 13.866a4 4 0 0 1 5 .01" />
            <path className="la-house-wifi__fx-far" d="M7 10.754a8 8 0 0 1 10 0" />
          </g>
          <rect className="la-house-wifi__fx-lamp" x="10.2" y="4.2" width="3.6" height="2.5" rx=".5" fill="#000" stroke="none" />
        </mask>
        <mask id={`la-house-wifi-signal-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <g clipPath={`url(#la-house-wifi-house-${uid})`}>
            <path className="la-house-wifi__fx-night" fill="#000" stroke="none" d="M2 1h20v21H2z" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-house-wifi-lit-${uid})`}>
        <g clipPath={`url(#la-house-wifi-house-${uid})`}>
          <path className="la-house-wifi__fx-night" fill="currentColor" stroke="none" d="M2 1h20v21H2z" />
        </g>
      </g>
      <g mask={`url(#la-house-wifi-signal-${uid})`}>
        <path d="M9.5 13.866a4 4 0 0 1 5 .01" />
        <path d="M12 17h.01" />
      </g>
      <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <g mask={`url(#la-house-wifi-signal-${uid})`}>
        <path d="M7 10.754a8 8 0 0 1 10 0" />
      </g>
    </svg>
  )
}

export default HouseWifiIcon
