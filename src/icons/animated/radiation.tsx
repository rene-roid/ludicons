import { useId, type SVGProps } from 'react'

export interface RadiationIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Going critical: the core throbs three times, each time a size bigger, and every throb pushes the glow further out along the blades
// until the whole sign is solid; then gamma waves shoot out through the three gaps and carry the glow away.
const css = `
.la-radiation { overflow: visible; }
.la-radiation .la-radiation__fx-core, .la-radiation .la-radiation__fx-glow, .la-radiation .la-radiation__fx-wave, .la-radiation .la-radiation__fx-ripple { opacity: 0; }
.la-radiation .la-radiation__fx-core, .la-radiation .la-radiation__glow, .la-radiation .la-radiation__spent { transform-box: view-box; transform-origin: 12px 12px; }
.la-radiation:hover .la-radiation__fx-core, .la-radiation.la-on .la-radiation__fx-core { animation: la-radiation-core-on 1.1s steps(1, end) both, la-radiation-core 1.1s both; }
.la-radiation:hover .la-radiation__fx-glow, .la-radiation.la-on .la-radiation__fx-glow { animation: la-radiation-glow-on 1.1s steps(1, end) both; }
.la-radiation:hover .la-radiation__glow, .la-radiation.la-on .la-radiation__glow { animation: la-radiation-glow 1.1s both; }
.la-radiation:hover .la-radiation__spent, .la-radiation.la-on .la-radiation__spent { animation: la-radiation-spent 1.1s both; }
.la-radiation:hover .la-radiation__fx-wave, .la-radiation.la-on .la-radiation__fx-wave { animation: la-radiation-wave 1.1s steps(1, end) both; }
.la-radiation:hover .la-radiation__fx-ripple, .la-radiation.la-on .la-radiation__fx-ripple { animation: la-radiation-ripple 1.1s steps(1, end) both; }
@keyframes la-radiation-core-on {
  0% { opacity: 0; }
  2.73% { opacity: 1; }
  99.09%, 100% { opacity: 0; }
}
@keyframes la-radiation-core {
  0%, 2.73% { transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8.18% { transform: scale(1); animation-timing-function: ease-in-out; }
  15.45% { transform: scale(.65); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20.91% { transform: scale(1.1); animation-timing-function: ease-in-out; }
  28.18% { transform: scale(.75); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.64%, 77.27% { transform: scale(1.2); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  99.09%, 100% { transform: scale(.5); }
}
@keyframes la-radiation-glow-on {
  0% { opacity: 0; }
  5.45% { opacity: 1; }
  90.91%, 100% { opacity: 0; }
}
@keyframes la-radiation-glow {
  0%, 5.45% { transform: scale(0.25); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10.91%, 18.18% { transform: scale(0.466); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.64%, 30.91% { transform: scale(0.683); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.09% { transform: scale(1); }
  100% { transform: scale(1); }
}
@keyframes la-radiation-spent {
  0%, 72.73% { transform: scale(.2); animation-timing-function: ease-in-out; }
  90.91% { transform: scale(1); }
  100% { transform: scale(1); }
}
@keyframes la-radiation-wave {
  0% { opacity: 0; }
  39.09% { opacity: 1; }
  47.27% { opacity: 0; }
  55.45% { opacity: 1; }
  63.64% { opacity: 0; }
  71.82% { opacity: 1; }
  80%, 100% { opacity: 0; }
}
@keyframes la-radiation-ripple {
  0% { opacity: 0; }
  47.27% { opacity: 1; }
  55.45% { opacity: 0; }
  63.64% { opacity: 1; }
  71.82% { opacity: 0; }
  80% { opacity: 1; }
  87.27%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-radiation .la-radiation__fx-core, .la-radiation .la-radiation__fx-glow, .la-radiation .la-radiation__glow, .la-radiation .la-radiation__spent, .la-radiation .la-radiation__fx-wave, .la-radiation .la-radiation__fx-ripple { animation: none !important; } }
`

export function RadiationIcon({ size = 24, animate, className, ...props }: RadiationIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const reachId = `la-radiation-reach-${uid}`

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
      className={`la-radiation${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={reachId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle className="la-radiation__glow" cx="12" cy="12" r="12" fill="white" stroke="none" />
          <circle className="la-radiation__spent" cx="12" cy="12" r="12" fill="black" stroke="none" />
        </mask>
      </defs>
      <path d="M12 12h.01" />
      <circle className="la-radiation__fx-core" cx="12" cy="12" r="1.7" fill="currentColor" stroke="none" />
      <path d="M14 15.464a4 4 0 0 1-4 0l-2.472 4.282a1 1 0 0 0 .465 1.416 10 10 0 0 0 8.014 0 1 1 0 0 0 .465-1.416z" />
      <path d="M16 12a4 4 0 0 0-2-3.464l2.472-4.282a1 1 0 0 1 1.46-.305 10 10 0 0 1 4.006 6.94A1 1 0 0 1 21 12z" />
      <path d="M8 12a4 4 0 0 1 2-3.464L7.528 4.254a1 1 0 0 0-1.46-.305 10 10 0 0 0-4.006 6.94A1 1 0 0 0 3 12z" />
      <g mask={`url(#${reachId})`}>
        <path className="la-radiation__fx-glow" fill="currentColor" d="M14 15.464a4 4 0 0 1-4 0l-2.472 4.282a1 1 0 0 0 .465 1.416 10 10 0 0 0 8.014 0 1 1 0 0 0 .465-1.416zM16 12a4 4 0 0 0-2-3.464l2.472-4.282a1 1 0 0 1 1.46-.305 10 10 0 0 1 4.006 6.94A1 1 0 0 1 21 12zM8 12a4 4 0 0 1 2-3.464L7.528 4.254a1 1 0 0 0-1.46-.305 10 10 0 0 0-4.006 6.94A1 1 0 0 0 3 12z" />
      </g>
      <g strokeWidth={1.7}>
        <path className="la-radiation__fx-wave" d="M12 6.4C12.8 5.9 12.8 4.6 12 4.1S10 2 12 1.4 14.4 -.8 12 -1.4" />
        <path className="la-radiation__fx-ripple" d="M12 6.4C11.2 5.9 11.2 4.6 12 4.1S14 2 12 1.4 9.6 -.8 12 -1.4" />
        <path className="la-radiation__fx-wave" transform="rotate(120 12 12)" d="M12 6.4C12.8 5.9 12.8 4.6 12 4.1S10 2 12 1.4 14.4 -.8 12 -1.4" />
        <path className="la-radiation__fx-ripple" transform="rotate(120 12 12)" d="M12 6.4C11.2 5.9 11.2 4.6 12 4.1S14 2 12 1.4 9.6 -.8 12 -1.4" />
        <path className="la-radiation__fx-wave" transform="rotate(240 12 12)" d="M12 6.4C12.8 5.9 12.8 4.6 12 4.1S10 2 12 1.4 14.4 -.8 12 -1.4" />
        <path className="la-radiation__fx-ripple" transform="rotate(240 12 12)" d="M12 6.4C11.2 5.9 11.2 4.6 12 4.1S14 2 12 1.4 9.6 -.8 12 -1.4" />
      </g>
    </svg>
  )
}

export default RadiationIcon
