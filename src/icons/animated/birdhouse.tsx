import { type SVGProps, useId } from 'react'

export interface BirdhouseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The tenant is home: a plump bird pops up from behind the roof, sits on the ridge and chirps twice, its beak wide
// open and the notes ringing out and ducks down again.
const css = `
.la-birdhouse { overflow: visible; }
.la-birdhouse .la-birdhouse__fx-bird, .la-birdhouse .la-birdhouse__fx-song { opacity: 0; }
.la-birdhouse:hover .la-birdhouse__fx-bird, .la-birdhouse.la-on .la-birdhouse__fx-bird { animation: la-birdhouse-bird 1.25s both; }
.la-birdhouse:hover .la-birdhouse__hop, .la-birdhouse.la-on .la-birdhouse__hop { animation: la-birdhouse-hop 1.25s both; }
.la-birdhouse:hover .la-birdhouse__fx-bird-shut, .la-birdhouse.la-on .la-birdhouse__fx-bird-shut { animation: la-birdhouse-bird-shut 1.25s both; }
.la-birdhouse:hover .la-birdhouse__fx-bird-open, .la-birdhouse.la-on .la-birdhouse__fx-bird-open { animation: la-birdhouse-bird-open 1.25s both; }
.la-birdhouse:hover .la-birdhouse__fx-song, .la-birdhouse.la-on .la-birdhouse__fx-song { animation: la-birdhouse-song 1.25s both; }
@keyframes la-birdhouse-bird {
  0% { opacity: 0; transform: translateY(12px); animation-timing-function: steps(1, end); }
  4.8% { opacity: 1; transform: translateY(12px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 80.8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  92% { opacity: 1; transform: translateY(12px); animation-timing-function: steps(1, end); }
  92.4%, 100% { opacity: 0; transform: translateY(12px); }
}
@keyframes la-birdhouse-hop {
  0%, 29.6% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.2% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38.4%, 49.6% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.2% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58.4%, 100% { transform: none; }
}
@keyframes la-birdhouse-bird-shut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  29.6% { opacity: 0; animation-timing-function: steps(1, end); }
  41.6% { opacity: 1; animation-timing-function: steps(1, end); }
  49.6% { opacity: 0; animation-timing-function: steps(1, end); }
  63.2%, 100% { opacity: 1; }
}
@keyframes la-birdhouse-bird-open {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  29.6% { opacity: 1; animation-timing-function: steps(1, end); }
  41.6% { opacity: 0; animation-timing-function: steps(1, end); }
  49.6% { opacity: 1; animation-timing-function: steps(1, end); }
  63.2%, 100% { opacity: 0; }
}
@keyframes la-birdhouse-song {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  31.2% { opacity: 1; animation-timing-function: steps(1, end); }
  41.6% { opacity: 0; animation-timing-function: steps(1, end); }
  51.2% { opacity: 1; animation-timing-function: steps(1, end); }
  63.2%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-birdhouse .la-birdhouse__fx-bird, .la-birdhouse .la-birdhouse__hop, .la-birdhouse .la-birdhouse__fx-bird-shut, .la-birdhouse .la-birdhouse__fx-bird-open, .la-birdhouse .la-birdhouse__fx-song { animation: none !important; } }
`

export function BirdhouseIcon({ size = 24, animate, className, ...props }: BirdhouseIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const skyId = `la-birdhouse-sky-${uid}`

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
      <defs>
        <clipPath id={skyId}>
          <path d="M-6-20h36V11L21 7l-7.3-5.3a3 3 0 0 0-3.4 0L3 7-6 13z" />
        </clipPath>
      </defs>
      <path d="M12 18v4" />
      <path d="m17 18 1.956-11.468" />
      <path d="m3 8 7.82-5.615a2 2 0 0 1 2.36 0L21 8" />
      <path d="M4 18h16" />
      <path d="M7 18 5.044 6.532" />
      <circle cx="12" cy="10" r="2" />
      <g clipPath={`url(#${skyId})`}>
        <g className="la-birdhouse__fx-bird">
          <g className="la-birdhouse__hop" fill="currentColor" stroke="none">
            <path className="la-birdhouse__fx-bird-body" fillRule="evenodd" d="M6.3-5.2a3.6 3.6 0 0 1 7-1.2c.4 1.2 1.4 1.7 2.7 1.2l4.3-2c.3 4.8-2.5 8.8-7.3 9.2V6h-2.4V2C7.8 1.6 6.3-1 6.3-5.2zM8.3-5.8a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0-2.2 0" />
            <path className="la-birdhouse__fx-bird-shut" d="M6.6-6.2 2.9-4.5l3.7 1.3z" />
            <path className="la-birdhouse__fx-bird-open" d="M7-7.2 2.8-7.6 6.6-4.6zM6.3-5 3.4-1.9l3.6-.6z" />
          </g>
        </g>
      </g>
      <path className="la-birdhouse__fx-song" strokeWidth="1.7" d="M.6-8.2l-1.7-1M-.2-4.6h-2M.6-1.2l-1.7 1" />
    </svg>
  )
}

export default BirdhouseIcon
