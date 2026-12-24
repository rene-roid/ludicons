import { type SVGProps, useId } from 'react'

export interface GlobePlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A new place on the map: the plus is pressed down hard and a pin drops onto the globe, sticks in it with a thud,
// stands there a moment and sinks into the spot it marked.
const css = `
.la-globe-plus .la-globe-plus__fx-pin, .la-globe-plus .la-globe-plus__fx-halo { transform-box: view-box; transform-origin: 9.6px 17.6px; }
.la-globe-plus .la-globe-plus__fx-pin { opacity: 0; }
.la-globe-plus .la-globe-plus__fx-halo { opacity: 0; }
.la-globe-plus:hover .la-globe-plus__plus, .la-globe-plus.la-on .la-globe-plus__plus { animation: la-globe-plus-press 1.25s both; }
.la-globe-plus:hover .la-globe-plus__fx-pin, .la-globe-plus.la-on .la-globe-plus__fx-pin { animation: la-globe-plus-pin 1.25s both; }
.la-globe-plus:hover .la-globe-plus__fx-halo, .la-globe-plus.la-on .la-globe-plus__fx-halo { animation: la-globe-plus-pin 1.25s both; }
.la-globe-plus:hover .la-globe-plus__world, .la-globe-plus.la-on .la-globe-plus__world { animation: la-globe-plus-thud 1.25s both; }
@keyframes la-globe-plus-press {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  8.8% { transform: translate(0px, -0.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15.2% { transform: translate(0px, 1.6px); animation-timing-function: linear; }
  20.8% { transform: translate(0px, 1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.8%, 100% { transform: none; }
}
@keyframes la-globe-plus-pin {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  15.2% { opacity: 1; transform: translate(0px, -11px) scale(0.5); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  31.2% { opacity: 1; transform: none; animation-timing-function: linear; }
  76.8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  89.6% { opacity: 1; transform: scale(0.1); animation-timing-function: steps(1, end); }
  89.68%, 100% { opacity: 0; transform: none; }
}
@keyframes la-globe-plus-thud {
  0% { transform: none; animation-timing-function: steps(1, end); }
  30.8% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.4% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.6%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-globe-plus .la-globe-plus__plus, .la-globe-plus .la-globe-plus__fx-pin, .la-globe-plus .la-globe-plus__fx-halo, .la-globe-plus .la-globe-plus__world { animation: none !important; } }
`

export function GlobePlusIcon({ size = 24, animate, className, ...props }: GlobePlusIconProps) {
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
      className={`la-globe-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-globe-plus-spot-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <path className="la-globe-plus__fx-halo" fill="#000" stroke="#000" strokeWidth={2.6} d="M9.6 17.6c-1.6-1.9-4.1-4-4.1-6.6a4.1 4.1 0 0 1 8.2 0c0 2.6-2.5 4.7-4.1 6.6z" />
        </mask>
      </defs>
      <g className="la-globe-plus__world">
        <g mask={`url(#la-globe-plus-spot-${uid})`}>
          <path d="M15.929 10.563A14.5 14.5 0 0 1 12 22a1 1 0 0 1 0-20 15 15 0 0 1 .68.768" />
          <path d="M21.92 10.734A10 10 0 0 1 12 22a14.5 14.5 0 0 1 0-20 10 10 0 0 1 1.266.08" />
          <path d="M22 12H2" />
        </g>
        <path className="la-globe-plus__fx-pin" fill="currentColor" stroke="none" fillRule="evenodd" d="M9.6 17.6c-1.6-1.9-4.1-4-4.1-6.6a4.1 4.1 0 0 1 8.2 0c0 2.6-2.5 4.7-4.1 6.6zM9.6 12.6a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2z" />
      </g>
      <g className="la-globe-plus__plus">
        <path d="M19 2v6" />
        <path d="M22 5h-6" />
      </g>
    </svg>
  )
}

export default GlobePlusIcon
