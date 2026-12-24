import { type SVGProps, useId } from 'react'

export interface CircleFadingArrowUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Loaded, then sent up: the progress ring goes round once, and as it comes to a stop the arrow leaves under the top
// of it and the next one rises into its place.
const css = `
.la-circle-fading-arrow-up .la-circle-fading-arrow-up__ring { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-fading-arrow-up .la-circle-fading-arrow-up__fx-next { opacity: 0; }
.la-circle-fading-arrow-up:hover .la-circle-fading-arrow-up__ring, .la-circle-fading-arrow-up.la-on .la-circle-fading-arrow-up__ring { animation: la-circle-fading-arrow-up-ring 1.05s both; }
.la-circle-fading-arrow-up:hover .la-circle-fading-arrow-up__run, .la-circle-fading-arrow-up.la-on .la-circle-fading-arrow-up__run { animation: la-circle-fading-arrow-up-run 1.05s both; }
.la-circle-fading-arrow-up:hover .la-circle-fading-arrow-up__fx-next, .la-circle-fading-arrow-up.la-on .la-circle-fading-arrow-up__fx-next { animation: la-circle-fading-arrow-up-next 1.05s both; }
@keyframes la-circle-fading-arrow-up-ring {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  72.38% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  72.57%, 100% { transform: none; }
}
@keyframes la-circle-fading-arrow-up-run {
  0%, 22.86% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.1% { transform: translate(0px, 1.6px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  97.14% { transform: translate(0px, -15px); animation-timing-function: steps(1, end); }
  97.33%, 100% { transform: none; }
}
@keyframes la-circle-fading-arrow-up-next {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  38.1% { opacity: 1; animation-timing-function: steps(1, end); }
  97.33%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-fading-arrow-up .la-circle-fading-arrow-up__ring, .la-circle-fading-arrow-up .la-circle-fading-arrow-up__run, .la-circle-fading-arrow-up .la-circle-fading-arrow-up__fx-next { animation: none !important; } }
`

export function CircleFadingArrowUpIcon({ size = 24, animate, className, ...props }: CircleFadingArrowUpIconProps) {
  const id = `la-circle-fading-arrow-up-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-circle-fading-arrow-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-window`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle cx="12" cy="12" r="9" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <g className="la-circle-fading-arrow-up__ring">
        <path d="M12 2a10 10 0 0 1 7.38 16.75" />
        <path d="M2.5 8.875a10 10 0 0 0-.5 3" />
        <path d="M2.83 16a10 10 0 0 0 2.43 3.4" />
        <path d="M4.636 5.235a10 10 0 0 1 .891-.857" />
        <path d="M8.644 21.42a10 10 0 0 0 7.631-.38" />
      </g>
      <g mask={`url(#${id}-window)`}>
        <g className="la-circle-fading-arrow-up__run">
          <path d="m16 12-4-4-4 4" />
          <path d="M12 16V8" />
          <g className="la-circle-fading-arrow-up__fx-next" transform="translate(0 15)">
            <path className="la-circle-fading-arrow-up__fx-next-arrow" d="m16 12-4-4-4 4" />
            <path className="la-circle-fading-arrow-up__fx-next-arrow" d="M12 16V8" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default CircleFadingArrowUpIcon
