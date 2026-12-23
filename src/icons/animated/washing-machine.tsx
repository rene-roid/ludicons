import type { SVGProps } from 'react'

export interface WashingMachineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Laundry day: the drum picks up speed, a T-shirt tumbles round and round behind the door while the machine rattles
// and suds pop out above it, then the drum winds down to a stop.
const css = `
.la-washing-machine .la-washing-machine__swirl { transform-box: view-box; transform-origin: 12px 13px; }
.la-washing-machine .la-washing-machine__fx-shirt { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-washing-machine .la-washing-machine__fx-bubble-1 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-washing-machine .la-washing-machine__fx-bubble-2 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-washing-machine .la-washing-machine__fx-bubble-3 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-washing-machine:hover .la-washing-machine__body, .la-washing-machine.la-on .la-washing-machine__body { animation: la-washing-machine-body 1.2s both; }
.la-washing-machine:hover .la-washing-machine__swirl, .la-washing-machine.la-on .la-washing-machine__swirl { animation: la-washing-machine-swirl 1.2s both; }
.la-washing-machine:hover .la-washing-machine__fx-shirt, .la-washing-machine.la-on .la-washing-machine__fx-shirt { animation: la-washing-machine-shirt 1.2s both; }
.la-washing-machine:hover .la-washing-machine__fx-bubble-1, .la-washing-machine.la-on .la-washing-machine__fx-bubble-1 { animation: la-washing-machine-bubble-1 1.2s both; }
.la-washing-machine:hover .la-washing-machine__fx-bubble-2, .la-washing-machine.la-on .la-washing-machine__fx-bubble-2 { animation: la-washing-machine-bubble-2 1.2s both; }
.la-washing-machine:hover .la-washing-machine__fx-bubble-3, .la-washing-machine.la-on .la-washing-machine__fx-bubble-3 { animation: la-washing-machine-bubble-3 1.2s both; }
@keyframes la-washing-machine-body {
  0% { transform: none; animation-timing-function: linear; }
  18.33% { transform: none; animation-timing-function: linear; }
  22.5% { transform: translateX(0.8px); animation-timing-function: linear; }
  27.5% { transform: translateX(-0.8px); animation-timing-function: linear; }
  32.5% { transform: translateX(0.8px); animation-timing-function: linear; }
  37.5% { transform: translateX(-0.8px); animation-timing-function: linear; }
  42.5% { transform: translateX(0.8px); animation-timing-function: linear; }
  47.5% { transform: translateX(-0.8px); animation-timing-function: linear; }
  52.5% { transform: translateX(0.8px); animation-timing-function: linear; }
  57.5% { transform: translateX(-0.8px); animation-timing-function: linear; }
  62.5% { transform: translateX(0.8px); animation-timing-function: linear; }
  67.5% { transform: translateX(-0.8px); animation-timing-function: linear; }
  74.17% { transform: none; }
  100% { transform: none; }
}
@keyframes la-washing-machine-swirl {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  19.17% { opacity: 1; transform: rotate(180deg); animation-timing-function: steps(1, end); }
  19.25% { opacity: 0; transform: rotate(-200deg); animation-timing-function: steps(1, end); }
  73.33% { opacity: 1; transform: rotate(-200deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-washing-machine-shirt {
  0% { opacity: 0; transform: translate(12px, 13px) rotate(0deg) translateY(.8px) rotate(0deg); animation-timing-function: steps(1, end); }
  19.17% { opacity: 1; transform: translate(12px, 13px) rotate(0deg) translateY(.8px) rotate(0deg); animation-timing-function: linear; }
  73.33% { opacity: 1; transform: translate(12px, 13px) rotate(540deg) translateY(.8px) rotate(-90deg); animation-timing-function: steps(1, end); }
  73.42% { opacity: 0; transform: translate(12px, 13px) rotate(540deg) translateY(.8px) rotate(-90deg); }
  100% { opacity: 0; transform: translate(12px, 13px) rotate(540deg) translateY(.8px) rotate(-90deg); }
}
@keyframes la-washing-machine-bubble-1 {
  0% { opacity: 0; transform: translate(1px, 3px) scale(.3); animation-timing-function: steps(1, end); }
  25% { opacity: 1; transform: translate(1px, 3px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.67% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  52.5% { opacity: 1; transform: translate(0px, -0.3px); animation-timing-function: steps(1, end); }
  52.58% { opacity: 0; transform: translate(0px, -0.3px); }
  100% { opacity: 0; transform: translate(0px, -0.3px); }
}
@keyframes la-washing-machine-bubble-2 {
  0% { opacity: 0; transform: translate(-1px, 3px) scale(.3); animation-timing-function: steps(1, end); }
  36.67% { opacity: 1; transform: translate(-1px, 3px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.33% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  64.17% { opacity: 1; transform: translate(0px, -0.3px); animation-timing-function: steps(1, end); }
  64.25% { opacity: 0; transform: translate(0px, -0.3px); }
  100% { opacity: 0; transform: translate(0px, -0.3px); }
}
@keyframes la-washing-machine-bubble-3 {
  0% { opacity: 0; transform: translate(0px, 3px) scale(.3); animation-timing-function: steps(1, end); }
  51.67% { opacity: 1; transform: translate(0px, 3px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68.33% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  79.17% { opacity: 1; transform: translate(0px, -0.3px); animation-timing-function: steps(1, end); }
  79.25% { opacity: 0; transform: translate(0px, -0.3px); }
  100% { opacity: 0; transform: translate(0px, -0.3px); }
}
@media (prefers-reduced-motion: reduce) { .la-washing-machine .la-washing-machine__body, .la-washing-machine .la-washing-machine__swirl, .la-washing-machine .la-washing-machine__fx-shirt, .la-washing-machine .la-washing-machine__fx-bubble-1, .la-washing-machine .la-washing-machine__fx-bubble-2, .la-washing-machine .la-washing-machine__fx-bubble-3 { animation: none !important; } }
`

export function WashingMachineIcon({ size = 24, animate, className, ...props }: WashingMachineIconProps) {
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
      className={`la-washing-machine${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-washing-machine__body">
        <path d="M3 6h3" />
        <path d="M17 6h.01" />
        <rect width="18" height="20" x="3" y="2" rx="2" />
        <circle cx="12" cy="13" r="5" />
        <path className="la-washing-machine__swirl" d="M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5" />
        {/* the laundry, and the suds it makes */}
        <path className="la-washing-machine__fx-shirt" fill="currentColor" strokeWidth={0.3} d="M-1-2.4-3.2-1.2-2.4.6-1.3 0V2.6H1.3V0L2.4.6 3.2-1.2 1-2.4Q0-1.3-1-2.4z" />
      </g>
      <circle className="la-washing-machine__fx-bubble-1" strokeWidth={1.2} cx="9.4" cy="5.4" r="1.2" />
      <circle className="la-washing-machine__fx-bubble-2" strokeWidth={1.2} cx="12.9" cy="5.2" r="1.4" />
      <circle className="la-washing-machine__fx-bubble-3" strokeWidth={1.2} cx="9.6" cy="5.2" r="1.4" />
    </svg>
  )
}

export default WashingMachineIcon
