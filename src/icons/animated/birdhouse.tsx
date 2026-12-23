import type { SVGProps } from 'react'

export interface BirdhouseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Somebody lives here: a bird pops its head out of the hole, chirps twice, its beak snapping open, blinks, and
// pulls back inside.
const css = `
.la-birdhouse .la-birdhouse__fx-bird { opacity: 0; }
.la-birdhouse .la-birdhouse__fx-bird { transform-box: view-box; transform-origin: 12px 10px; }
.la-birdhouse:hover .la-birdhouse__hole, .la-birdhouse.la-on .la-birdhouse__hole { animation: la-birdhouse-hole 1.2s both; }
.la-birdhouse:hover .la-birdhouse__fx-bird, .la-birdhouse.la-on .la-birdhouse__fx-bird { animation: la-birdhouse-bird 1.2s both; }
.la-birdhouse:hover .la-birdhouse__fx-bird-head, .la-birdhouse.la-on .la-birdhouse__fx-bird-head { animation: la-birdhouse-bird-head 1.2s both; }
.la-birdhouse:hover .la-birdhouse__fx-bird-shut, .la-birdhouse.la-on .la-birdhouse__fx-bird-shut { animation: la-birdhouse-bird-shut 1.2s both; }
.la-birdhouse:hover .la-birdhouse__fx-bird-open, .la-birdhouse.la-on .la-birdhouse__fx-bird-open { animation: la-birdhouse-bird-open 1.2s both; }
@keyframes la-birdhouse-hole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  5.83% { opacity: 0; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 1; }
}
@keyframes la-birdhouse-bird {
  0% { opacity: 0; transform: scale(.45); animation-timing-function: steps(1, end); }
  5.83% { opacity: 1; transform: scale(.45); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.17%, 33.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.67% { opacity: 1; transform: translateY(-0.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45%, 50% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.33% { opacity: 1; transform: translateY(-0.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.33%, 80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90% { opacity: 1; transform: scale(.45); animation-timing-function: steps(1, end); }
  90.42%, 100% { opacity: 0; transform: scale(.45); }
}
@keyframes la-birdhouse-bird-head {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-birdhouse-bird-shut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  33.33% { opacity: 0; animation-timing-function: steps(1, end); }
  43.33% { opacity: 1; animation-timing-function: steps(1, end); }
  50% { opacity: 0; animation-timing-function: steps(1, end); }
  61.67%, 100% { opacity: 1; }
}
@keyframes la-birdhouse-bird-open {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  33.33% { opacity: 1; animation-timing-function: steps(1, end); }
  43.33% { opacity: 0; animation-timing-function: steps(1, end); }
  50% { opacity: 1; animation-timing-function: steps(1, end); }
  61.67%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-birdhouse .la-birdhouse__hole, .la-birdhouse .la-birdhouse__fx-bird, .la-birdhouse .la-birdhouse__fx-bird-head, .la-birdhouse .la-birdhouse__fx-bird-shut, .la-birdhouse .la-birdhouse__fx-bird-open { animation: none !important; } }
`

export function BirdhouseIcon({ size = 24, animate, className, ...props }: BirdhouseIconProps) {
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
      className={`la-birdhouse${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12 18v4" />
      <path d="m17 18 1.956-11.468" />
      <path d="m3 8 7.82-5.615a2 2 0 0 1 2.36 0L21 8" />
      <path d="M4 18h16" />
      <path d="M7 18 5.044 6.532" />
      <circle className="la-birdhouse__hole" cx="12" cy="10" r="2" />
      <g className="la-birdhouse__fx-bird">
        <g transform="translate(.9 1.3) scale(.88)">
          <path className="la-birdhouse__fx-bird-head" fill="currentColor" stroke="none" fillRule="evenodd" d="M13.3 6.7c.1-1 .7-1.8 1.8-2.2-.1.7 0 1.2.3 1.7.6-.4 1.2-.5 1.9-.3-.6.5-.8 1.1-.8 1.8a4.1 4.1 0 1 1-3.2-1zM11.2 9.8a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0-2.4 0" />
          <path className="la-birdhouse__fx-bird-shut" fill="currentColor" stroke="none" d="M8.9 9.5 6.6 11.4l2.6 1.2z" />
          <path className="la-birdhouse__fx-bird-open" fill="currentColor" stroke="none" d="M9.2 8.7 6.4 8.8l2.4 2zM8.9 11.6l-2.2 2.2 3-.4z" />
        </g>
      </g>
    </svg>
  )
}

export default BirdhouseIcon
