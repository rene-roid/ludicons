import { useId, type SVGProps } from 'react'

export interface DisplayPortIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It finds its display: the port stretches up into a monitor, a stand drops out underneath, and the contact bar turns
// into a smile with two eyes that blink hello; then it all folds back into the port.
const css = `
.la-display-port .la-display-port__fx-parts, .la-display-port .la-display-port__fx-top, .la-display-port .la-display-port__fx-side, .la-display-port .la-display-port__fx-stand, .la-display-port .la-display-port__fx-smile, .la-display-port .la-display-port__fx-eyes { opacity: 0; }
.la-display-port .la-display-port__fx-eyes { transform-box: view-box; transform-origin: 12px 7.5px; }
.la-display-port:hover .la-display-port__shell, .la-display-port.la-on .la-display-port__shell { animation: la-display-port-run-shell 1.25s both; }
.la-display-port:hover .la-display-port__bar, .la-display-port.la-on .la-display-port__bar { animation: la-display-port-run-bar 1.25s both; }
.la-display-port:hover .la-display-port__fx-parts, .la-display-port.la-on .la-display-port__fx-parts { animation: la-display-port-parts 1.25s both; }
.la-display-port:hover .la-display-port__fx-top, .la-display-port.la-on .la-display-port__fx-top { animation: la-display-port-top 1.25s both; }
.la-display-port:hover .la-display-port__fx-side, .la-display-port.la-on .la-display-port__fx-side { animation: la-display-port-side 1.25s both; }
.la-display-port:hover .la-display-port__fx-stand, .la-display-port.la-on .la-display-port__fx-stand { animation: la-display-port-stand 1.25s both; }
.la-display-port:hover .la-display-port__fx-smile, .la-display-port.la-on .la-display-port__fx-smile { animation: la-display-port-smile 1.25s both; }
.la-display-port:hover .la-display-port__fx-eyes, .la-display-port.la-on .la-display-port__fx-eyes { animation: la-display-port-eyes 1.25s both; }
@keyframes la-display-port-run-shell {
  0% { opacity:1; animation-timing-function: steps(1, end); }
  3% { opacity:0; animation-timing-function: steps(1, end); }
  97%, 100% { opacity:1; }
}
@keyframes la-display-port-run-bar {
  0% { opacity:1; animation-timing-function: steps(1, end); }
  18% { opacity:0; animation-timing-function: steps(1, end); }
  82%, 100% { opacity:1; }
}
@keyframes la-display-port-parts {
  0% { opacity:0; animation-timing-function: steps(1, end); }
  3% { opacity:1; animation-timing-function: steps(1, end); }
  97%, 100% { opacity:0; }
}
@keyframes la-display-port-top {
  0% { opacity:1; transform:none; animation-timing-function: steps(1, end); }
  3% { opacity:1; transform:none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22%, 78% { opacity:1; transform:translateY(-5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { opacity:1; transform:none; }
}
@keyframes la-display-port-side {
  0% { opacity:1; stroke-dasharray:.375 2; animation-timing-function: steps(1, end); }
  3% { opacity:1; stroke-dasharray:.375 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22%, 78% { opacity:1; stroke-dasharray:1.05 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { opacity:1; stroke-dasharray:.375 2; }
}
@keyframes la-display-port-stand {
  0% { opacity:0; transform:translateY(-5px); animation-timing-function: steps(1, end); }
  8% { opacity:1; transform:translateY(-5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24%, 74% { opacity:1; transform:none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87.9% { opacity:1; transform:translateY(-5px); animation-timing-function: steps(1, end); }
  88% { opacity:0; transform:translateY(-5px); animation-timing-function: steps(1, end); }
  100% { opacity:0; transform:translateY(-5px); }
}
@keyframes la-display-port-smile {
  0% { opacity:0; animation-timing-function: steps(1, end); }
  18% { opacity:1; animation-timing-function: steps(1, end); }
  82%, 100% { opacity:0; }
}
@keyframes la-display-port-eyes {
  0% { opacity:0; transform:none; animation-timing-function: steps(1, end); }
  18% { opacity:1; transform:none; animation-timing-function: steps(1, end); }
  44% { opacity:1; transform:scale(1.1, .5); animation-timing-function: steps(1, end); }
  52% { opacity:1; transform:none; animation-timing-function: steps(1, end); }
  82%, 100% { opacity:0; transform:none; }
}
@media (prefers-reduced-motion: reduce) { .la-display-port .la-display-port__shell, .la-display-port .la-display-port__bar, .la-display-port .la-display-port__fx-parts, .la-display-port .la-display-port__fx-top, .la-display-port .la-display-port__fx-side, .la-display-port .la-display-port__fx-stand, .la-display-port .la-display-port__fx-smile, .la-display-port .la-display-port__fx-eyes { animation: none !important; } }
`

export function DisplayPortIcon({ size = 24, animate, className, ...props }: DisplayPortIconProps) {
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
      className={`la-display-port${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${uid}-under`}>
          <path d="M0 16.5h24V24H0z" />
        </clipPath>
      </defs>
      <path d="M2 12.167a2 2 0 0 0 .59 1.421" />
      <path d="m2.708 13.706 1.588 1.588" />
      <path d="M4.414 15.412a2 2 0 0 0 1.42.588" />
      <path className="la-display-port__shell" d="M6 16h15a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v3" />
      <path className="la-display-port__bar" d="M7 12h10" />
      {/* the shell in pieces so it can stretch, the stand and the face */}
      <g>
        <path className="la-display-port__fx-parts" d="M6 16h15a1 1 0 0 0 1-1v-3" />
        <path className="la-display-port__fx-side" pathLength={1} d="M2 12V4" />
        <path className="la-display-port__fx-side" pathLength={1} d="M22 12V4" />
        <path className="la-display-port__fx-top" d="M2 9a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1" />
      </g>
      <g clipPath={`url(#${uid}-under)`}>
        <path className="la-display-port__fx-stand" d="M12 16v5M8 21h8" />
      </g>
      <path className="la-display-port__fx-eyes" d="M9 7v1M15 7v1" />
      <path className="la-display-port__fx-smile" d="M8.4 11.2a4.6 4.6 0 0 0 7.2 0" />
    </svg>
  )
}

export default DisplayPortIcon
