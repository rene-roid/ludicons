import { type SVGProps, useId } from 'react'

export interface TentIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pitched: the door drops out of sight and the poles fold up narrow, then they are spread wide again on the ground,
// and the door opens between them.
const css = `
.la-tent .la-tent__pole-a, .la-tent .la-tent__pole-b { transform-box: view-box; transform-origin: 12px 6.43px; }
.la-tent:hover .la-tent__lift, .la-tent.la-on .la-tent__lift { animation: la-tent-lift 1s both; }
.la-tent:hover .la-tent__pole-a, .la-tent.la-on .la-tent__pole-a { animation: la-tent-pole-a 1s both; }
.la-tent:hover .la-tent__pole-b, .la-tent.la-on .la-tent__pole-b { animation: la-tent-pole-b 1s both; }
.la-tent:hover .la-tent__door, .la-tent.la-on .la-tent__door { animation: la-tent-door 1s both; }
@keyframes la-tent-lift {
  0%, 11% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40%, 50% { transform: translate(0px, -1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-tent-pole-a {
  0%, 11% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40%, 50% { transform: rotate(-13deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-tent-pole-b {
  0%, 11% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40%, 50% { transform: rotate(13deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-tent-door {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .7, .8); }
  21%, 64% { transform: translate(0px, 7.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-tent .la-tent__lift, .la-tent .la-tent__pole-a, .la-tent .la-tent__pole-b, .la-tent .la-tent__door { animation: none !important; } }
`

export function TentIcon({ size = 24, animate, className, ...props }: TentIconProps) {
  const id = `la-tent-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-tent${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-above`}>
          <path d="M0 0h24v21H0z" />
        </clipPath>
      </defs>
      <g className="la-tent__lift">
        <path className="la-tent__pole-a" d="M3.5 21 14 3" />
        <path className="la-tent__pole-b" d="M20.5 21 10 3" />
      </g>
      <g clipPath={`url(#${id}-above)`}>
        <path className="la-tent__door" d="M15.5 21 12 15l-3.5 6" />
      </g>
      <path d="M2 21h20" />
    </svg>
  )
}

export default TentIcon
