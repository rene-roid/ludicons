import { type SVGProps, useId } from 'react'

export interface BiohazardIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It spreads: the core goes dark and the infection creeps out from it along every blade, swelling the sign thick
// and black to its tips, before it shrinks back into the core.
const css = `
.la-biohazard .la-biohazard__fx-germ, .la-biohazard .la-biohazard__fx-goo, .la-biohazard .la-biohazard__fx-spread { opacity: 0; }
.la-biohazard .la-biohazard__fx-germ { transform-box: fill-box; transform-origin: center; }
.la-biohazard .la-biohazard__fx-spread { transform-box: view-box; transform-origin: 12px 12px; }
.la-biohazard:hover .la-biohazard__fx-germ, .la-biohazard.la-on .la-biohazard__fx-germ { animation: la-biohazard-germ 1.2s both; }
.la-biohazard:hover .la-biohazard__fx-goo, .la-biohazard.la-on .la-biohazard__fx-goo { animation: la-biohazard-goo 1.2s both; }
.la-biohazard:hover .la-biohazard__fx-spread, .la-biohazard.la-on .la-biohazard__fx-spread { animation: la-biohazard-spread 1.2s both; }
@keyframes la-biohazard-germ {
  0% { opacity: 0; transform: scale(.5); animation-timing-function: steps(1, end); }
  3.33% { opacity: 1; transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.33%, 83.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  95% { opacity: 1; transform: scale(.5); animation-timing-function: steps(1, end); }
  95.42%, 100% { opacity: 0; transform: scale(.5); }
}
@keyframes la-biohazard-goo {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11.67% { opacity: 1; animation-timing-function: steps(1, end); }
  88.33%, 100% { opacity: 0; }
}
@keyframes la-biohazard-spread {
  0% { opacity: 0; transform: scale(.15); animation-timing-function: steps(1, end); }
  10.83% { opacity: 1; transform: scale(.15); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  46.67%, 61.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  87.5% { opacity: 1; transform: scale(.15); animation-timing-function: steps(1, end); }
  88.33%, 100% { opacity: 0; transform: scale(.15); }
}
@media (prefers-reduced-motion: reduce) { .la-biohazard .la-biohazard__fx-germ, .la-biohazard .la-biohazard__fx-goo, .la-biohazard .la-biohazard__fx-spread { animation: none !important; } }
`

export function BiohazardIcon({ size = 24, animate, className, ...props }: BiohazardIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const reachId = `la-biohazard-reach-${uid}`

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
      <defs>
        <mask id={reachId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle className="la-biohazard__fx-spread" cx="12" cy="12" r="14" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <circle cx="12" cy="11.9" r="2" />
      <path d="M6.7 3.4c-.9 2.5 0 5.2 2.2 6.7C6.5 9 3.7 9.6 2 11.6" />
      <path d="m8.9 10.1 1.4.8" />
      <path d="M17.3 3.4c.9 2.5 0 5.2-2.2 6.7 2.4-1.2 5.2-.6 6.9 1.5" />
      <path d="m15.1 10.1-1.4.8" />
      <path d="M16.7 20.8c-2.6-.4-4.6-2.6-4.7-5.3-.2 2.6-2.1 4.8-4.7 5.2" />
      <path d="M12 13.9v1.6" />
      <path d="M13.5 5.4q-1.5-.3-3 0" />
      <path d="M17 16.4c.7-.7 1.2-1.6 1.5-2.5" />
      <path d="M5.5 13.9c.3.9.8 1.8 1.5 2.5" />
      <circle className="la-biohazard__fx-germ" cx="12" cy="11.9" r="3.4" fill="currentColor" stroke="none" />
      <g mask={`url(#${reachId})`}>
        <path className="la-biohazard__fx-goo" strokeWidth="3.3" d="M6.7 3.4c-.9 2.5 0 5.2 2.2 6.7C6.5 9 3.7 9.6 2 11.6M8.9 10.1l1.4.8M17.3 3.4c.9 2.5 0 5.2-2.2 6.7 2.4-1.2 5.2-.6 6.9 1.5m15.1 10.1-1.4.8M16.7 20.8c-2.6-.4-4.6-2.6-4.7-5.3-.2 2.6-2.1 4.8-4.7 5.2M12 13.9v1.6M13.5 5.4q-1.5-.3-3 0M17 16.4c.7-.7 1.2-1.6 1.5-2.5M5.5 13.9c.3.9.8 1.8 1.5 2.5" />
      </g>
    </svg>
  )
}

export default BiohazardIcon
