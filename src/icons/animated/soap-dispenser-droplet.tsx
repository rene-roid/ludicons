import { useId, type SVGProps } from 'react'

export interface SoapDispenserDropletIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Two good pumps: each push on the nozzle fills the drop with soap, half and then to the brim, and the full drop
// foams up into bubbles that float off and pop as it empties again.
const css = `
.la-soap-dispenser-droplet .la-soap-dispenser-droplet__fx-soap { opacity: 0; }
.la-soap-dispenser-droplet .la-soap-dispenser-droplet__fx-bubble-1 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-soap-dispenser-droplet .la-soap-dispenser-droplet__fx-bubble-2 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-soap-dispenser-droplet .la-soap-dispenser-droplet__fx-bubble-3 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-soap-dispenser-droplet:hover .la-soap-dispenser-droplet__pump, .la-soap-dispenser-droplet.la-on .la-soap-dispenser-droplet__pump { animation: la-soap-dispenser-droplet-pump 1.2s both; }
.la-soap-dispenser-droplet:hover .la-soap-dispenser-droplet__fx-soap, .la-soap-dispenser-droplet.la-on .la-soap-dispenser-droplet__fx-soap { animation: la-soap-dispenser-droplet-soap 1.2s both; }
.la-soap-dispenser-droplet:hover .la-soap-dispenser-droplet__fx-bubble-1, .la-soap-dispenser-droplet.la-on .la-soap-dispenser-droplet__fx-bubble-1 { animation: la-soap-dispenser-droplet-bubble-1 1.2s both; }
.la-soap-dispenser-droplet:hover .la-soap-dispenser-droplet__fx-bubble-2, .la-soap-dispenser-droplet.la-on .la-soap-dispenser-droplet__fx-bubble-2 { animation: la-soap-dispenser-droplet-bubble-2 1.2s both; }
.la-soap-dispenser-droplet:hover .la-soap-dispenser-droplet__fx-bubble-3, .la-soap-dispenser-droplet.la-on .la-soap-dispenser-droplet__fx-bubble-3 { animation: la-soap-dispenser-droplet-bubble-3 1.2s both; }
@keyframes la-soap-dispenser-droplet-pump {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  5% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.33% { transform: translate(0px, 2px); animation-timing-function: linear; }
  19.17% { transform: translate(0px, 2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.83% { transform: none; animation-timing-function: linear; }
  34.17% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41.67% { transform: translate(0px, 2px); animation-timing-function: linear; }
  47.5% { transform: translate(0px, 2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.67% { transform: none; }
  100% { transform: none; }
}
@keyframes la-soap-dispenser-droplet-soap {
  0% { opacity: 1; transform: translate(-6px, 13px); animation-timing-function: linear; }
  10% { opacity: 1; transform: translate(-6px, 13px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.5% { opacity: 1; transform: translate(-3px, 6px); animation-timing-function: linear; }
  37.5% { opacity: 1; transform: translate(-2px, 6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55% { opacity: 1; transform: translate(0px, -2px); animation-timing-function: linear; }
  60% { opacity: 1; transform: translate(0px, -2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33% { opacity: 1; transform: translate(-6px, 13px); }
  100% { opacity: 1; transform: translate(-6px, 13px); }
}
@keyframes la-soap-dispenser-droplet-bubble-1 {
  0% { opacity: 0; transform: translate(-1.5px, 2.5px) scale(.3); animation-timing-function: steps(1, end); }
  51.67% { opacity: 1; transform: translate(-1.5px, 2.5px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70.83% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  81.67% { opacity: 1; transform: translate(0px, -0.4px); animation-timing-function: steps(1, end); }
  81.75% { opacity: 0; transform: translate(0px, -0.4px); }
  100% { opacity: 0; transform: translate(0px, -0.4px); }
}
@keyframes la-soap-dispenser-droplet-bubble-2 {
  0% { opacity: 0; transform: translate(-3px, 4px) scale(.3); animation-timing-function: steps(1, end); }
  58.33% { opacity: 1; transform: translate(-3px, 4px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  77.5% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  88.33% { opacity: 1; transform: translate(0px, -0.4px); animation-timing-function: steps(1, end); }
  88.42% { opacity: 0; transform: translate(0px, -0.4px); }
  100% { opacity: 0; transform: translate(0px, -0.4px); }
}
@keyframes la-soap-dispenser-droplet-bubble-3 {
  0% { opacity: 0; transform: translate(0px, 5px) scale(.3); animation-timing-function: steps(1, end); }
  65.83% { opacity: 1; transform: translate(0px, 5px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  85% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  95.83% { opacity: 1; transform: translate(0px, -0.4px); animation-timing-function: steps(1, end); }
  95.92% { opacity: 0; transform: translate(0px, -0.4px); }
  100% { opacity: 0; transform: translate(0px, -0.4px); }
}
@media (prefers-reduced-motion: reduce) { .la-soap-dispenser-droplet .la-soap-dispenser-droplet__pump, .la-soap-dispenser-droplet .la-soap-dispenser-droplet__fx-soap, .la-soap-dispenser-droplet .la-soap-dispenser-droplet__fx-bubble-1, .la-soap-dispenser-droplet .la-soap-dispenser-droplet__fx-bubble-2, .la-soap-dispenser-droplet .la-soap-dispenser-droplet__fx-bubble-3 { animation: none !important; } }
`

export function SoapDispenserDropletIcon({ size = 24, animate, className, ...props }: SoapDispenserDropletIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const clipId = `la-soap-dispenser-droplet-clip-${uid}`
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
      className={`la-soap-dispenser-droplet${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={clipId}>
          <path d="M19.29 14.76A6.67 6.67 0 0 1 17 11a6.6 6.6 0 0 1-2.29 3.76c-1.15.92-1.71 2.04-1.71 3.19 0 2.22 1.8 4.05 4 4.05s4-1.83 4-4.05c0-1.16-.57-2.26-1.71-3.19" />
        </clipPath>
      </defs>
      <g className="la-soap-dispenser-droplet__pump">
        <path d="M10.5 2v4" />
        <path d="M14 2H7a2 2 0 0 0-2 2" />
      </g>
      {/* the soap that fills the drop */}
      <g clipPath={`url(#${clipId})`}>
        <path className="la-soap-dispenser-droplet__fx-soap" fill="currentColor" stroke="none" d="M8 11q1.5-1.4 3 0t3 0 3 0 3 0 3 0 3 0 3 0V25H8z" />
      </g>
      <path d="M19.29 14.76A6.67 6.67 0 0 1 17 11a6.6 6.6 0 0 1-2.29 3.76c-1.15.92-1.71 2.04-1.71 3.19 0 2.22 1.8 4.05 4 4.05s4-1.83 4-4.05c0-1.16-.57-2.26-1.71-3.19" />
      <path d="M9.607 21H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h7V7a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" />
      <circle className="la-soap-dispenser-droplet__fx-bubble-1" strokeWidth={1.4} cx="18.4" cy="7.2" r="1.5" />
      <circle className="la-soap-dispenser-droplet__fx-bubble-2" strokeWidth={1.4} cx="20.6" cy="3.4" r="2" />
      <circle className="la-soap-dispenser-droplet__fx-bubble-3" strokeWidth={1.4} cx="17" cy="2.9" r="1.2" />
    </svg>
  )
}

export default SoapDispenserDropletIcon
