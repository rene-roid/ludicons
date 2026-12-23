import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BeakerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Reaction: one drop falls into the beaker and the liquid turns dark, surges up to the brim and boils, bubbles
// racing up through it, until it is spent, sinks back and clears.
const css = `
.la-beaker .la-beaker__fx-drop, .la-beaker .la-beaker__fx-brew, .la-beaker .la-beaker__fx-bub-a, .la-beaker .la-beaker__fx-bub-b, .la-beaker .la-beaker__fx-bub-c { opacity: 0; }
.la-beaker .la-beaker__fx-drop { transform-box: view-box; transform-origin: 12px 6px; }
.la-beaker .la-beaker__fx-bub-a { transform-box: fill-box; transform-origin: center; }
.la-beaker .la-beaker__fx-bub-b { transform-box: fill-box; transform-origin: center; }
.la-beaker .la-beaker__fx-bub-c { transform-box: fill-box; transform-origin: center; }
.la-beaker:hover .la-beaker__line, .la-beaker.la-on .la-beaker__line { animation: la-beaker-line 1130ms both; }
.la-beaker:hover .la-beaker__fx-drop, .la-beaker.la-on .la-beaker__fx-drop { animation: la-beaker-fx-drop 1130ms both; }
.la-beaker:hover .la-beaker__fx-brew, .la-beaker.la-on .la-beaker__fx-brew { animation: la-beaker-fx-brew 1130ms both; }
.la-beaker:hover .la-beaker__fx-bub-a, .la-beaker.la-on .la-beaker__fx-bub-a { animation: la-beaker-fx-bub-a 1130ms both; }
.la-beaker:hover .la-beaker__fx-bub-b, .la-beaker.la-on .la-beaker__fx-bub-b { animation: la-beaker-fx-bub-b 1130ms both; }
.la-beaker:hover .la-beaker__fx-bub-c, .la-beaker.la-on .la-beaker__fx-bub-c { animation: la-beaker-fx-bub-c 1130ms both; }
@keyframes la-beaker-line {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  29.2% { opacity: 0; animation-timing-function: steps(1, end); }
  78.76% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-beaker-fx-drop {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  2.65% { opacity: 1; transform: scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  9.73% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  18.58% { opacity: 1; transform: translate(0, 4px); animation-timing-function: steps(1, end); }
  18.67% { opacity: 0; transform: translate(0, 4px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0, 4px); }
}
@keyframes la-beaker-fx-brew {
  0% { opacity: 0; transform: translate(0, 9.5px); animation-timing-function: steps(1, end); }
  18.58% { opacity: 1; transform: translate(0, 9.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.17% { opacity: 1; transform: translate(0, 1.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.56% { opacity: 1; transform: translate(0, 2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  61.95% { opacity: 1; transform: translate(0, 1.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70.8% { opacity: 1; transform: translate(0, 1.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.81% { opacity: 1; transform: translate(0, 18px); animation-timing-function: steps(1, end); }
  93.89% { opacity: 0; transform: translate(0, 18px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0, 18px); }
}
@keyframes la-beaker-fx-bub-a {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  22.12% { opacity: 1; transform: scale(0.6); animation-timing-function: linear; }
  46.02% { opacity: 1; transform: translate(0, -11px) scale(1.2); animation-timing-function: steps(1, end); }
  46.11% { opacity: 0; transform: translate(0, -11px) scale(1.2); animation-timing-function: steps(1, end); }
  49.56% { opacity: 1; transform: scale(0.6); animation-timing-function: linear; }
  72.57% { opacity: 1; transform: translate(0, -10px) scale(1.2); animation-timing-function: steps(1, end); }
  72.65% { opacity: 0; transform: translate(0, -10px) scale(1.2); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0, -10px) scale(1.2); }
}
@keyframes la-beaker-fx-bub-b {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  30.97% { opacity: 1; transform: scale(0.6); animation-timing-function: linear; }
  54.87% { opacity: 1; transform: translate(0, -11px) scale(1.2); animation-timing-function: steps(1, end); }
  54.96% { opacity: 0; transform: translate(0, -11px) scale(1.2); animation-timing-function: steps(1, end); }
  58.41% { opacity: 1; transform: scale(0.6); animation-timing-function: linear; }
  79.65% { opacity: 1; transform: translate(0, -6px) scale(1.1); animation-timing-function: steps(1, end); }
  79.73% { opacity: 0; transform: translate(0, -6px) scale(1.1); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0, -6px) scale(1.1); }
}
@keyframes la-beaker-fx-bub-c {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  38.05% { opacity: 1; transform: scale(0.6); animation-timing-function: linear; }
  63.72% { opacity: 1; transform: translate(0, -11px) scale(1.2); animation-timing-function: steps(1, end); }
  63.81% { opacity: 0; transform: translate(0, -11px) scale(1.2); animation-timing-function: steps(1, end); }
  65.49% { opacity: 1; transform: scale(0.6); animation-timing-function: linear; }
  82.3% { opacity: 1; transform: translate(0, -4px); animation-timing-function: steps(1, end); }
  82.39% { opacity: 0; transform: translate(0, -4px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0, -4px); }
}
@media (prefers-reduced-motion: reduce) { .la-beaker .la-beaker__line, .la-beaker .la-beaker__fx-drop, .la-beaker .la-beaker__fx-brew, .la-beaker .la-beaker__fx-bub-a, .la-beaker .la-beaker__fx-bub-b, .la-beaker .la-beaker__fx-bub-c { animation: none !important; } }
`

export function BeakerIcon({ size = 24, animate, className, ...props }: BeakerIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-beaker${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-beaker-glass-${id}`}><path d="M6 3v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3" /></clipPath>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`la-beaker-fizz-${id}`}>
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <circle className="la-beaker__fx-bub-a" fill="#000" stroke="none" cx="9.5" cy="18" r="1.5" />
          <circle className="la-beaker__fx-bub-b" fill="#000" stroke="none" cx="14.5" cy="18.5" r="1.7" />
          <circle className="la-beaker__fx-bub-c" fill="#000" stroke="none" cx="12" cy="18" r="1.3" />
        </mask>
      </defs>
      <path d="M4.5 3h15" />
      <path className="la-beaker__line" d="M6 14h12" />
      <path className="la-beaker__fx-drop" fill="currentColor" stroke="none" d="M12 5.5c1.3 1.5 2 2.4 2 3.4a2 2 0 0 1-4 0c0-1 .7-1.9 2-3.4z" />
      <g clipPath={`url(#la-beaker-glass-${id})`}><g mask={`url(#la-beaker-fizz-${id})`}><path className="la-beaker__fx-brew" fill="currentColor" stroke="none" d="M5 5c1.8-1.3 3.5-1.3 5.2 0s3.6 1.3 5.2 0 2.4-1 3.6-.5V24H5z" /></g></g>
      <path d="M6 3v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3" />
    </svg>
  )
}

export default BeakerIcon
