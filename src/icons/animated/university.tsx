import { type SVGProps, useId } from 'react'

export interface UniversityIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Lights on, as in school: it gets dark over the building from the ground up, its windows shine floor by floor, then
// the round one and the door, and as the light of day returns they are outlines again.
const css = `
.la-university .la-university__lamp, .la-university__door { transform: scale(0); }
.la-university .la-university__lamp { transform-box: view-box; transform-origin: 12px 10px; }
.la-university .la-university__door { transform-box: view-box; transform-origin: 12px 21px; }
.la-university .la-university__fx-night { opacity: 0; }
.la-university:hover .la-university__fx-night, .la-university.la-on .la-university__fx-night { animation: la-university-fx-night 1.04s both; }
.la-university:hover .la-university__low, .la-university.la-on .la-university__low { animation: la-university-low 1.04s both; }
.la-university:hover .la-university__high, .la-university.la-on .la-university__high { animation: la-university-high 1.04s both; }
.la-university:hover .la-university__lamp, .la-university.la-on .la-university__lamp { animation: la-university-lamp 1.04s both; }
.la-university:hover .la-university__door, .la-university.la-on .la-university__door { animation: la-university-door 1.04s both; }
@keyframes la-university-fx-night {
  0% { opacity: 1; transform: translateY(22px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34.62%, 65.38% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.15%, 100% { opacity: 1; transform: translateY(22px); }
}
@keyframes la-university-low {
  0%, 17.31% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.73%, 67.31% { stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.31%, 100% { stroke-width: 2px; }
}
@keyframes la-university-high {
  0%, 25.96% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.38%, 67.31% { stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.31%, 100% { stroke-width: 2px; }
}
@keyframes la-university-lamp {
  0%, 33.65% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  48.08% { transform: none; animation-timing-function: steps(1, end); }
  96.63%, 100% { transform: scale(0); }
}
@keyframes la-university-door {
  0%, 42.31% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  56.73% { transform: none; animation-timing-function: steps(1, end); }
  96.63%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-university .la-university__fx-night, .la-university .la-university__low, .la-university .la-university__high, .la-university .la-university__lamp, .la-university .la-university__door { animation: none !important; } }
`

export function UniversityIcon({ size = 24, animate, className, ...props }: UniversityIconProps) {
  const id = `la-university-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-university${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-university__fx-night" fill="#000" stroke="none" d="M0 1h24v22H0z" />
        </mask>
        <mask id={`${id}-dark`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path d="M22 7a1 1 0 0 0-1-1h-2a2 2 0 0 1-1.143-.359L13.143 2.36a2 2 0 0 0-2.286-.001L6.143 5.64A2 2 0 0 1 5 6H3a1 1 0 0 0-1 1v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2z" fill="#fff" stroke="none" />
          <path className="la-university__low" stroke="#000" d="M6 16h.01M18 16h.01" />
          <path className="la-university__high" stroke="#000" d="M6 12h.01M18 12h.01" />
          <circle className="la-university__lamp" cx="12" cy="10" r="2.2" fill="#000" stroke="none" />
          <path className="la-university__door" d="M9.7 21.5V18a2.3 2.3 0 0 1 4.6 0v3.5z" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${id}-bare)`}>
        <path d="M6 12h.01" />
        <path d="M18 12h.01" />
        <path d="M6 16h.01" />
        <path d="M18 16h.01" />
        <path d="M14 21v-3a2 2 0 0 0-4 0v3" />
        <circle cx="12" cy="10" r="2" />
      </g>
      <path d="M22 7a1 1 0 0 0-1-1h-2a2 2 0 0 1-1.143-.359L13.143 2.36a2 2 0 0 0-2.286-.001L6.143 5.64A2 2 0 0 1 5 6H3a1 1 0 0 0-1 1v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2z" />
      <g mask={`url(#${id}-dark)`}>
        <path className="la-university__fx-night" fill="currentColor" stroke="none" d="M0 1h24v22H0z" />
      </g>
    </svg>
  )
}

export default UniversityIcon
