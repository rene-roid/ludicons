import type { SVGProps } from 'react'

export interface BiohazardIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hazard: the core swells and the three blades burst outward along their own axes (each with its connector tick, the
// ring pieces drifting out a beat behind), while the whole sign shrinks to make room; then everything is sucked back in
// past rest and the sign locks with a thump. No rotation: the sign is 3-fold symmetric, so a turn would read as a fan.
const css = `
.la-biohazard__sign { transform-box: view-box; transform-origin: 12px 11.9px; }
.la-biohazard__core { transform-box: fill-box; transform-origin: center; }
.la-biohazard__blade--1 { --x: -.866px; --y: -.5px; }
.la-biohazard__blade--2 { --x: .866px; --y: -.5px; }
.la-biohazard__blade--3 { --x: 0px; --y: 1px; }
.la-biohazard__ring--1 { --x: 0px; --y: -1px; }
.la-biohazard__ring--2 { --x: .866px; --y: .5px; }
.la-biohazard__ring--3 { --x: -.866px; --y: .5px; }
.la-biohazard:hover .la-biohazard__sign, .la-biohazard.la-on .la-biohazard__sign { animation: la-biohazard-burst 1.1s both; }
.la-biohazard:hover .la-biohazard__core, .la-biohazard.la-on .la-biohazard__core { animation: la-biohazard-swell 1.1s both; }
.la-biohazard:hover .la-biohazard__blade, .la-biohazard.la-on .la-biohazard__blade { animation: la-biohazard-blow 1.1s both; }
.la-biohazard:hover .la-biohazard__ring, .la-biohazard.la-on .la-biohazard__ring { animation: la-biohazard-drift 1.1s both; }
@keyframes la-biohazard-burst {
  0%   { transform: none; animation-timing-function: ease-in-out; }
  14%  { transform: scale(.97); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%  { transform: scale(.85); animation-timing-function: ease-in-out; }
  52%  { transform: scale(.87); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62%  { transform: scale(1.04); animation-timing-function: ease-out; }
  70%  { transform: scale(.98); animation-timing-function: ease-in-out; }
  80%, 100% { transform: none; }
}
@keyframes la-biohazard-swell {
  0%   { transform: none; animation-timing-function: ease-in-out; }
  14%  { transform: scale(1.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%  { transform: scale(1.5); animation-timing-function: ease-in-out; }
  52%  { transform: scale(1.35); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62%  { transform: scale(.8); animation-timing-function: cubic-bezier(.34, 1.56, .64, 1); }
  78%, 100% { transform: none; }
}
/* same stops and easings as the sign's shrink, so the tips stay inside the frame at every frame */
@keyframes la-biohazard-blow {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%  { transform: translate(calc(var(--x) * 2.4), calc(var(--y) * 2.4)); animation-timing-function: ease-in-out; }
  52%  { transform: translate(calc(var(--x) * 2.1), calc(var(--y) * 2.1)); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62%  { transform: translate(calc(var(--x) * -.5), calc(var(--y) * -.5)); animation-timing-function: ease-out; }
  72%  { transform: translate(calc(var(--x) * .15), calc(var(--y) * .15)); animation-timing-function: ease-in-out; }
  82%, 100% { transform: none; }
}
/* the ring pieces trail the blades, a beat later and not as far */
@keyframes la-biohazard-drift {
  0%, 18% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34%  { transform: translate(calc(var(--x) * 1.4), calc(var(--y) * 1.4)); animation-timing-function: ease-in-out; }
  54%  { transform: translate(calc(var(--x) * 1.2), calc(var(--y) * 1.2)); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64%  { transform: translate(calc(var(--x) * -.4), calc(var(--y) * -.4)); animation-timing-function: ease-out; }
  76%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-biohazard .la-biohazard__sign, .la-biohazard .la-biohazard__core, .la-biohazard .la-biohazard__blade, .la-biohazard .la-biohazard__ring { animation: none !important; } }
`

export function BiohazardIcon({ size = 24, animate, className, ...props }: BiohazardIconProps) {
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
      className={`la-biohazard${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-biohazard__sign">
        <circle className="la-biohazard__core" cx="12" cy="11.9" r="2" />
        <g className="la-biohazard__blade la-biohazard__blade--1">
          <path d="M6.7 3.4c-.9 2.5 0 5.2 2.2 6.7C6.5 9 3.7 9.6 2 11.6" />
          <path d="m8.9 10.1 1.4.8" />
        </g>
        <g className="la-biohazard__blade la-biohazard__blade--2">
          <path d="M17.3 3.4c.9 2.5 0 5.2-2.2 6.7 2.4-1.2 5.2-.6 6.9 1.5" />
          <path d="m15.1 10.1-1.4.8" />
        </g>
        <g className="la-biohazard__blade la-biohazard__blade--3">
          <path d="M16.7 20.8c-2.6-.4-4.6-2.6-4.7-5.3-.2 2.6-2.1 4.8-4.7 5.2" />
          <path d="M12 13.9v1.6" />
        </g>
        <path className="la-biohazard__ring la-biohazard__ring--1" d="M13.5 5.4q-1.5-.3-3 0" />
        <path className="la-biohazard__ring la-biohazard__ring--2" d="M17 16.4c.7-.7 1.2-1.6 1.5-2.5" />
        <path className="la-biohazard__ring la-biohazard__ring--3" d="M5.5 13.9c.3.9.8 1.8 1.5 2.5" />
      </g>
    </svg>
  )
}

export default BiohazardIcon
