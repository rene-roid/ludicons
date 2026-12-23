import type { SVGProps } from 'react'

export interface LampCeilingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Like a moth to a lamp: the lamp is pushed up on its cord and lit, and a big moth flutters out of the dark, bumps against
// the glowing bulb, flits round under it and bumps the other side. The light goes out, the moth is gone, and the lamp comes down again.
const css = `
.la-lamp-ceiling .la-lamp-ceiling__fx-bulb { opacity: 0; }
.la-lamp-ceiling .la-lamp-ceiling__fx-moth { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-lamp-ceiling .la-lamp-ceiling__flap { transform-box: view-box; transform-origin: 0 0; }
.la-lamp-ceiling:hover .la-lamp-ceiling__cord, .la-lamp-ceiling.la-on .la-lamp-ceiling__cord { animation: la-lamp-ceiling-cord 1.35s both; }
.la-lamp-ceiling:hover .la-lamp-ceiling__lamp, .la-lamp-ceiling.la-on .la-lamp-ceiling__lamp { animation: la-lamp-ceiling-lamp 1.35s both; }
.la-lamp-ceiling:hover .la-lamp-ceiling__fx-bulb, .la-lamp-ceiling.la-on .la-lamp-ceiling__fx-bulb { animation: la-lamp-ceiling-fx-bulb 1.35s both; }
.la-lamp-ceiling:hover .la-lamp-ceiling__fx-moth, .la-lamp-ceiling.la-on .la-lamp-ceiling__fx-moth { animation: la-lamp-ceiling-fx-moth 1.35s both; }
.la-lamp-ceiling:hover .la-lamp-ceiling__flap, .la-lamp-ceiling.la-on .la-lamp-ceiling__flap { animation: la-lamp-ceiling-flap 1.35s both; }
@keyframes la-lamp-ceiling-cord {
  0% { stroke-dasharray: 5 20; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  13.33% { stroke-dasharray: 1 20; animation-timing-function: steps(1, end); }
  83.7% { stroke-dasharray: 1 20; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  98.52% { stroke-dasharray: 5 20; animation-timing-function: steps(1, end); }
  100% { stroke-dasharray: 5 20; }
}
@keyframes la-lamp-ceiling-lamp {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  13.33% { transform: translateY(-4px); animation-timing-function: steps(1, end); }
  83.7% { transform: translateY(-4px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  98.52% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-lamp-ceiling-fx-bulb {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  15.56% { opacity: 1; animation-timing-function: steps(1, end); }
  82.96% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-lamp-ceiling-fx-moth {
  0% { opacity: 0; transform: translate(22px, 21.5px) rotate(10deg) scale(0.35); animation-timing-function: steps(1, end); }
  19.26% { opacity: 1; transform: translate(22px, 21.5px) rotate(10deg) scale(0.35); animation-timing-function: linear; }
  24.89% { opacity: 1; transform: translate(19.4px, 19.2px) rotate(14deg) scale(1.12); animation-timing-function: linear; }
  30.59% { opacity: 1; transform: translate(19px, 18.4px) rotate(-26deg) scale(1.12); animation-timing-function: linear; }
  36.22% { opacity: 1; transform: translate(19px, 20px) rotate(-14deg) scale(1.12); animation-timing-function: linear; }
  41.85% { opacity: 1; transform: translate(16.6px, 20.6px) rotate(-34deg) scale(1.12); animation-timing-function: linear; }
  47.56% { opacity: 1; transform: translate(13.6px, 20.2px) rotate(-14deg) scale(1.12); animation-timing-function: linear; }
  53.19% { opacity: 1; transform: translate(10.4px, 20.2px) rotate(8deg) scale(1.12); animation-timing-function: linear; }
  58.89% { opacity: 1; transform: translate(7.4px, 20.6px) rotate(34deg) scale(1.12); animation-timing-function: linear; }
  64.52% { opacity: 1; transform: translate(5.4px, 20px) rotate(14deg) scale(1.12); animation-timing-function: linear; }
  70.15% { opacity: 1; transform: translate(5.2px, 18.6px) rotate(26deg) scale(1.12); animation-timing-function: linear; }
  75.85% { opacity: 1; transform: translate(4.2px, 19.8px) rotate(-12deg) scale(1.12); animation-timing-function: linear; }
  81.48% { opacity: 1; transform: translate(2px, 21.5px) rotate(-18deg) scale(0.35); animation-timing-function: steps(1, end); }
  81.63% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-lamp-ceiling-flap {
  0% { transform: scaleX(1); animation-timing-function: ease-in-out; }
  3.33% { transform: scaleX(0.38); animation-timing-function: ease-in-out; }
  6.67% { transform: scaleX(1); animation-timing-function: ease-in-out; }
  10% { transform: scaleX(0.38); animation-timing-function: ease-in-out; }
  13.33% { transform: scaleX(1); animation-timing-function: ease-in-out; }
  16.67% { transform: scaleX(0.38); animation-timing-function: ease-in-out; }
  20% { transform: scaleX(1); animation-timing-function: ease-in-out; }
  23.33% { transform: scaleX(0.38); animation-timing-function: ease-in-out; }
  26.67% { transform: scaleX(1); animation-timing-function: ease-in-out; }
  30% { transform: scaleX(0.38); animation-timing-function: ease-in-out; }
  33.33% { transform: scaleX(1); animation-timing-function: ease-in-out; }
  36.67% { transform: scaleX(0.38); animation-timing-function: ease-in-out; }
  40% { transform: scaleX(1); animation-timing-function: ease-in-out; }
  43.33% { transform: scaleX(0.38); animation-timing-function: ease-in-out; }
  46.67% { transform: scaleX(1); animation-timing-function: ease-in-out; }
  50% { transform: scaleX(0.38); animation-timing-function: ease-in-out; }
  53.33% { transform: scaleX(1); animation-timing-function: ease-in-out; }
  56.67% { transform: scaleX(0.38); animation-timing-function: ease-in-out; }
  60% { transform: scaleX(1); animation-timing-function: ease-in-out; }
  63.33% { transform: scaleX(0.38); animation-timing-function: ease-in-out; }
  66.67% { transform: scaleX(1); animation-timing-function: ease-in-out; }
  70% { transform: scaleX(0.38); animation-timing-function: ease-in-out; }
  73.33% { transform: scaleX(1); animation-timing-function: ease-in-out; }
  76.67% { transform: scaleX(0.38); animation-timing-function: ease-in-out; }
  80% { transform: scaleX(1); animation-timing-function: ease-in-out; }
  83.33% { transform: scaleX(0.38); animation-timing-function: ease-in-out; }
  86.67% { transform: scaleX(1); animation-timing-function: ease-in-out; }
  90% { transform: scaleX(0.38); animation-timing-function: ease-in-out; }
  93.33% { transform: scaleX(1); animation-timing-function: ease-in-out; }
  96.67% { transform: scaleX(0.38); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-lamp-ceiling .la-lamp-ceiling__cord, .la-lamp-ceiling .la-lamp-ceiling__lamp, .la-lamp-ceiling .la-lamp-ceiling__fx-bulb, .la-lamp-ceiling .la-lamp-ceiling__fx-moth, .la-lamp-ceiling .la-lamp-ceiling__flap { animation: none !important; } }
`

export function LampCeilingIcon({ size = 24, animate, className, ...props }: LampCeilingIconProps) {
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
      className={`la-lamp-ceiling${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-lamp-ceiling__cord" d="M12 2v5" />
      <g className="la-lamp-ceiling__lamp">
        <path d="M14.829 15.998a3 3 0 1 1-5.658 0" />
        <path d="M20.92 14.606A1 1 0 0 1 20 16H4a1 1 0 0 1-.92-1.394l3-7A1 1 0 0 1 7 7h10a1 1 0 0 1 .92.606z" />
        <path className="la-lamp-ceiling__fx-bulb" fill="currentColor" d="M14.829 15.998a3 3 0 1 1-5.658 0z" />
      </g>
      <g className="la-lamp-ceiling__fx-moth">
        <g className="la-lamp-ceiling__flap">
          <path className="la-lamp-ceiling__fx-moth-wings" fill="currentColor" stroke="none" d="M.4.2C.8-2.2 3.5-3.7 4-2.2 4.4-.7 2.6.5.4.4zM-.4.2C-.8-2.2-3.5-3.7-4-2.2-4.4-.7-2.6.5-.4.4zM.4.5C2 .4 3.2 1.4 2.6 2.6 1.9 3.6.7 2.6.4 1.1zM-.4.5C-2 .4-3.2 1.4-2.6 2.6-1.9 3.6-.7 2.6-.4 1.1z" />
          <path className="la-lamp-ceiling__fx-moth-body" strokeWidth={1.2} d="M0-1.2V2" />
        </g>
      </g>
    </svg>
  )
}

export default LampCeilingIcon
