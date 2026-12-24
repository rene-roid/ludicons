import { type SVGProps, useId } from 'react'

export interface PipetteIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One drop: the bulb is squeezed and let go, ink is sucked up the glass, and with a second squeeze it runs down again
// and one fat drop swells at the tip and falls.
const css = `
.la-pipette { overflow: visible; }
.la-pipette__fx-ink, .la-pipette__fx-drop { opacity: 0; }
.la-pipette__fx-drop { transform-box: view-box; transform-origin: 2.6px 22px; }
.la-pipette:hover .la-pipette__bulb, .la-pipette.la-on .la-pipette__bulb { animation: la-pipette-bulb 1.2s both; }
.la-pipette:hover .la-pipette__fx-ink, .la-pipette.la-on .la-pipette__fx-ink { animation: la-pipette-ink 1.2s both; }
.la-pipette:hover .la-pipette__fx-drop, .la-pipette.la-on .la-pipette__fx-drop { animation: la-pipette-drop 1.2s both; }
@keyframes la-pipette-bulb {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.17% { transform: translate(-1.7px, 1.7px); }
  14.17% { transform: translate(-1.7px, 1.7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.5% { transform: none; }
  43.33% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.33% { transform: translate(-1.7px, 1.7px); }
  71.67% { transform: translate(-1.7px, 1.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.33%, 100% { transform: none; }
}
@keyframes la-pipette-ink {
  0% { opacity: 0; transform: translate(-13px, 13px); animation-timing-function: steps(1, end); }
  12.5% { opacity: 1; transform: translate(-13px, 13px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.67% { opacity: 1; transform: none; }
  44.17% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.67% { opacity: 1; transform: translate(-13px, 13px); animation-timing-function: steps(1, end); }
  71.75%, 100% { opacity: 0; transform: translate(-13px, 13px); }
}
@keyframes la-pipette-drop {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  47.5% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.83% { opacity: 1; transform: scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 1; transform: translateY(3px) scale(.9); animation-timing-function: linear; }
  88.33% { opacity: 1; transform: translateY(5px) scale(.2); animation-timing-function: steps(1, end); }
  88.42%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-pipette .la-pipette__bulb, .la-pipette .la-pipette__fx-ink, .la-pipette .la-pipette__fx-drop { animation: none !important; } }
`

export function PipetteIcon({ size = 24, animate, className, ...props }: PipetteIconProps) {
  const id = `la-pipette-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-pipette${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-glass`}><path d="m12 9-8.414 8.414A2 2 0 0 0 3 18.828v1.344a2 2 0 0 1-.586 1.414A2 2 0 0 1 3.828 21h1.344a2 2 0 0 0 1.414-.586L15 12z" /></clipPath>
        <mask id={`${id}-behind`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-pipette__bulb" d="m18 9 .4.4a1 1 0 1 1-3 3l-3.8-3.8a1 1 0 1 1 3-3l.4.4 3.4-3.4a1 1 0 1 1 3 3z" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path className="la-pipette__fx-drop" fill="currentColor" stroke="none" d="M2.6 22C3.4 24 5.6 25.2 5.6 27.4a3 3 0 0 1-6 0C-.4 25.2 1.8 24 2.6 22z" />
      <g clipPath={`url(#${id}-glass)`}>
        <path className="la-pipette__fx-ink" fill="currentColor" stroke="none" d="M7.5 5 18 15.5V30H-6V5z" />
      </g>
      <g mask={`url(#${id}-behind)`}>
        <path d="m12 9-8.414 8.414A2 2 0 0 0 3 18.828v1.344a2 2 0 0 1-.586 1.414A2 2 0 0 1 3.828 21h1.344a2 2 0 0 0 1.414-.586L15 12" />
      </g>
      <path className="la-pipette__bulb" d="m18 9 .4.4a1 1 0 1 1-3 3l-3.8-3.8a1 1 0 1 1 3-3l.4.4 3.4-3.4a1 1 0 1 1 3 3z" />
      <path d="m2 22 .414-.414" />
    </svg>
  )
}

export default PipetteIcon
