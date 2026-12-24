import { type SVGProps, useId } from 'react'

export interface RefreshCcwPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Turning back time: there is an apple in the middle, and, chomp, chomp, a bite is gone on the right and another on the left and only the core is left; the
// arrows wind back, whirl once right round backwards, and one after the other the bites are back in it: a whole apple again. Then it is gone.
// The arrows draw in a little while they whirl; the bites are cut out with a mask.
const css = `
.la-refresh-ccw-playful .la-refresh-ccw-playful__fit, .la-refresh-ccw-playful .la-refresh-ccw-playful__spin { transform-box: view-box; transform-origin: 12px 12px; }
.la-refresh-ccw-playful .la-refresh-ccw-playful__fx-apple { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-refresh-ccw-playful .la-refresh-ccw-playful__fx-bite-1, .la-refresh-ccw-playful .la-refresh-ccw-playful__fx-bite-2 { opacity: 0; }
.la-refresh-ccw-playful:hover .la-refresh-ccw-playful__fit, .la-refresh-ccw-playful.la-on .la-refresh-ccw-playful__fit { animation: la-refresh-ccw-playful-fit 1.55s both; }
.la-refresh-ccw-playful:hover .la-refresh-ccw-playful__spin, .la-refresh-ccw-playful.la-on .la-refresh-ccw-playful__spin { animation: la-refresh-ccw-playful-spin 1.55s both; }
.la-refresh-ccw-playful:hover .la-refresh-ccw-playful__fx-apple, .la-refresh-ccw-playful.la-on .la-refresh-ccw-playful__fx-apple { animation: la-refresh-ccw-playful-apple 1.55s both; }
.la-refresh-ccw-playful:hover .la-refresh-ccw-playful__fx-bite-1, .la-refresh-ccw-playful.la-on .la-refresh-ccw-playful__fx-bite-1 { animation: la-refresh-ccw-playful-bite-1 1.55s both; }
.la-refresh-ccw-playful:hover .la-refresh-ccw-playful__fx-bite-2, .la-refresh-ccw-playful.la-on .la-refresh-ccw-playful__fx-bite-2 { animation: la-refresh-ccw-playful-bite-2 1.55s both; }
@keyframes la-refresh-ccw-playful-fit {
  0%, 21.94% { transform: none; animation-timing-function: ease-in-out; }
  38.71%, 60.65% { transform: scale(.86); animation-timing-function: ease-in-out; }
  72.9%, 100% { transform: none; }
}
@keyframes la-refresh-ccw-playful-spin {
  0%, 21.94% { transform: none; animation-timing-function: ease-in-out; }
  38.71% { transform: rotate(35deg); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  75.48% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  75.55%, 100% { transform: none; }
}
@keyframes la-refresh-ccw-playful-apple {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  2.58% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  11.61%, 19.29% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  19.35% { opacity: 1; transform: translateX(-1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.81% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  30.32% { opacity: 1; transform: translateX(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.77%, 85.81% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  93.55% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  93.61%, 100% { opacity: 0; transform: none; }
}
@keyframes la-refresh-ccw-playful-bite-1 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  19.35% { opacity: 1; animation-timing-function: steps(1, end); }
  65.16%, 100% { opacity: 0; }
}
@keyframes la-refresh-ccw-playful-bite-2 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  30.32% { opacity: 1; animation-timing-function: steps(1, end); }
  55.48%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-refresh-ccw-playful .la-refresh-ccw-playful__fit, .la-refresh-ccw-playful .la-refresh-ccw-playful__spin, .la-refresh-ccw-playful .la-refresh-ccw-playful__fx-apple, .la-refresh-ccw-playful .la-refresh-ccw-playful__fx-bite-1, .la-refresh-ccw-playful .la-refresh-ccw-playful__fx-bite-2 { animation: none !important; } }
`

export function RefreshCcwPlayfulIcon({ size = 24, animate, className, ...props }: RefreshCcwPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const appleId = `la-refresh-ccw-playful-apple-${uid}`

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
      className={`la-refresh-ccw-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={appleId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g fill="black" stroke="none">
            <path className="la-refresh-ccw-playful__fx-bite-1" d="M17 9.8a1.7 1.7 0 0 0-2.9 1.7 1.7 1.7 0 0 0 0 2.7 1.7 1.7 0 0 0 2.9 1.7z" />
            <path className="la-refresh-ccw-playful__fx-bite-2" d="M7 9.8a1.7 1.7 0 0 1 2.9 1.7 1.7 1.7 0 0 1 0 2.7 1.7 1.7 0 0 1-2.9 1.7z" />
          </g>
        </mask>
      </defs>
      <g className="la-refresh-ccw-playful__fit">
        <g className="la-refresh-ccw-playful__spin">
          <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
          <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
          <path d="M16 16h5v5" />
        </g>
      </g>
      <g mask={`url(#${appleId})`}>
        <g className="la-refresh-ccw-playful__fx-apple">
          <path className="la-refresh-ccw-playful__fx-apple-a" fill="currentColor" stroke="none" d="M12 10.3c-1-.8-2.1-.9-3-.5-1.5.7-1.7 2.4-1.2 3.8.6 1.7 1.5 2.9 2.7 2.9.6 0 .9-.3 1.5-.3s.9.3 1.5.3c1.2 0 2.1-1.2 2.7-2.9.5-1.4.3-3.1-1.2-3.8-.9-.4-2-.3-3 .5z" />
          <path className="la-refresh-ccw-playful__fx-apple-b" strokeWidth={1.3} d="M12.1 9.2q0-1.2.9-1.8" />
        </g>
      </g>
    </svg>
  )
}

export default RefreshCcwPlayfulIcon
