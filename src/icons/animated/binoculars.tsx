import { type SVGProps, useId } from 'react'

export interface BinocularsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Somebody is looking: the two barrels open like a pair of eyes, look one way and then the other, blink, stare
// straight at you, and close again.
const css = `
.la-binoculars .la-binoculars__fx-gap, .la-binoculars .la-binoculars__fx-lid, .la-binoculars .la-binoculars__fx-eyes { opacity: 0; }
.la-binoculars .la-binoculars__fx-eyes-dot { transform-box: fill-box; transform-origin: center; }
.la-binoculars:hover .la-binoculars__line, .la-binoculars.la-on .la-binoculars__line { animation: la-binoculars-line 1.25s both; }
.la-binoculars:hover .la-binoculars__fx-lid, .la-binoculars.la-on .la-binoculars__fx-lid { animation: la-binoculars-lid 1.25s both; }
.la-binoculars:hover .la-binoculars__fx-gap, .la-binoculars.la-on .la-binoculars__fx-gap { animation: la-binoculars-gap 1.25s both; }
.la-binoculars:hover .la-binoculars__open, .la-binoculars.la-on .la-binoculars__open { animation: la-binoculars-open 1.25s both; }
.la-binoculars:hover .la-binoculars__fx-eyes, .la-binoculars.la-on .la-binoculars__fx-eyes { animation: la-binoculars-eyes 1.25s both; }
.la-binoculars:hover .la-binoculars__fx-eyes-dot, .la-binoculars.la-on .la-binoculars__fx-eyes-dot { animation: la-binoculars-eyes-dot 1.25s both; }
@keyframes la-binoculars-line {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.6% { opacity: 0; animation-timing-function: steps(1, end); }
  98%, 100% { opacity: 1; }
}
@keyframes la-binoculars-lid {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  1.6% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.6%, 12% { opacity: 1; transform: translateY(3.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.6%, 55.2% { opacity: 1; transform: translateY(-5.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  59.2%, 61.6% { opacity: 1; transform: translateY(2.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68%, 80.8% { opacity: 1; transform: translateY(-6.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.8%, 91.2% { opacity: 1; transform: translateY(3.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  97.6% { opacity: 1; transform: none; animation-timing-function: linear; }
  98%, 100% { opacity: 0; transform: none; }
}
@keyframes la-binoculars-gap {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.6% { opacity: 1; animation-timing-function: steps(1, end); }
  98%, 100% { opacity: 0; }
}
@keyframes la-binoculars-open {
  0%, 1.6% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.6%, 12% { transform: translateY(3.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.6%, 55.2% { transform: translateY(-5.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  59.2%, 61.6% { transform: translateY(2.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68%, 80.8% { transform: translateY(-6.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.8%, 91.2% { transform: translateY(3.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  97.6%, 100% { transform: none; }
}
@keyframes la-binoculars-eyes {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  10.4%, 23.2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.6%, 40% { opacity: 1; transform: translateX(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.2%, 56% { opacity: 1; transform: translateX(1px); animation-timing-function: steps(1, end); }
  60% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 0; transform: none; }
}
@keyframes la-binoculars-eyes-dot {
  0%, 61.6% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69.6%, 90.4% { transform: scale(1.18); animation-timing-function: steps(1, end); }
  91.2%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-binoculars .la-binoculars__line, .la-binoculars .la-binoculars__fx-lid, .la-binoculars .la-binoculars__fx-gap, .la-binoculars .la-binoculars__open, .la-binoculars .la-binoculars__fx-eyes, .la-binoculars .la-binoculars__fx-eyes-dot { animation: none !important; } }
`

export function BinocularsIcon({ size = 24, animate, className, ...props }: BinocularsIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const barrelsId = `la-binoculars-barrels-${uid}`
  const belowId = `la-binoculars-below-${uid}`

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
      className={`la-binoculars${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={barrelsId}>
          <path d="M4 21a2 2 0 0 1-2-2v-3.851c0-1.39 2-2.962 2-4.829V8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2z" />
          <path d="M20 21a2 2 0 0 0 2-2v-3.851c0-1.39-2-2.962-2-4.829V8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v11a2 2 0 0 0 2 2z" />
        </clipPath>
        <clipPath id={belowId}>
          <path className="la-binoculars__open" d="M0 16h24v16H0z" />
        </clipPath>
      </defs>
      <path d="M10 10h4" />
      <path d="M19 7V4a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3" />
      <path d="M20 21a2 2 0 0 0 2-2v-3.851c0-1.39-2-2.962-2-4.829V8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v11a2 2 0 0 0 2 2z" />
      <path className="la-binoculars__line" d="M22 16H2" />
      <path d="M4 21a2 2 0 0 1-2-2v-3.851c0-1.39 2-2.962 2-4.829V8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2z" />
      <path d="M9 7V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3" />
      <path className="la-binoculars__fx-gap" d="M10 16h4" />
      <g clipPath={`url(#${barrelsId})`}>
        <path className="la-binoculars__fx-lid" d="M22 16H2" />
        <g clipPath={`url(#${belowId})`}>
          <g className="la-binoculars__fx-eyes">
            <circle className="la-binoculars__fx-eyes-dot" cx="6" cy="15.9" r="2.1" fill="currentColor" stroke="none" />
            <circle className="la-binoculars__fx-eyes-dot" cx="18" cy="15.9" r="2.1" fill="currentColor" stroke="none" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BinocularsIcon
