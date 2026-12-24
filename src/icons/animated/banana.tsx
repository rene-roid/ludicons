import { useId, type SVGProps } from 'react'

export interface BananaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pulled in and grown again: the banana slides down into its peel until only the peel is left, and grows back up out of it,
// swinging upright to its full length.
// While it plays, the fruit outline is split along the peel's edge into two clipped __fx stand-ins (the peel's
// cup, which stays, and the fruit above it, which moves); together they are exactly the original path.
const css = `
.la-banana .la-banana__fx-peel { opacity: 0; }
.la-banana .la-banana__fx-fruit { transform-box: view-box; transform-origin: 14px 15px; opacity: 0; }
.la-banana:hover .la-banana__whole, .la-banana.la-on .la-banana__whole { animation: la-banana-hide 1.1s both; }
.la-banana:hover .la-banana__fx-peel, .la-banana.la-on .la-banana__fx-peel { animation: la-banana-show 1.1s both; }
.la-banana:hover .la-banana__fx-fruit, .la-banana.la-on .la-banana__fx-fruit { animation: la-banana-grow 1.1s both; }
@keyframes la-banana-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1%, 93% { opacity: 0; animation-timing-function: steps(1, end); }
  94%, 100% { opacity: 1; }
}
@keyframes la-banana-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1%, 93% { opacity: 1; animation-timing-function: steps(1, end); }
  94%, 100% { opacity: 0; }
}
@keyframes la-banana-grow {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .7, .8); }
  34%, 42% { opacity: 1; transform: translateY(11px) scale(.6) rotate(-14deg); animation-timing-function: cubic-bezier(.25, .5, .25, 1); }
  90% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  94%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-banana .la-banana__whole, .la-banana .la-banana__fx-peel, .la-banana .la-banana__fx-fruit { animation: none !important; } }
`

const FRUIT = 'M5.15 17.89c5.52-1.52 8.65-6.89 7-12C11.55 4 11.5 2 13 2c3.22 0 5 5.5 5 8 0 6.5-4.2 12-10.49 12C5.11 22 2 22 2 20c0-1.5 1.14-1.55 3.15-2.11'

export function BananaIcon({ size = 24, animate, className, ...props }: BananaIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-banana${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the line where the peel's edge crosses the fruit: above it is fruit, below it is the peel's cup */}
        <clipPath id={`${id}-fruit`}>
          <path d="M0 0H24V20H22L21.26 17.15L19.25 15.14L16.5 14.4L15.08 14.59L14 15L12.08 12.72L9.56 11.75L6.76 11.9L4 13L0 13Z" />
        </clipPath>
        <clipPath id={`${id}-peel`}>
          <path d="M0 13L4 13L6.76 11.9L9.56 11.75L12.08 12.72L14 15L15.08 14.59L16.5 14.4L19.25 15.14L21.26 17.15L22 20H24V24H0Z" />
        </clipPath>
      </defs>
      <path d="M4 13c3.5-2 8-2 10 2a5.5 5.5 0 0 1 8 5" />
      <path className="la-banana__whole" d="M5.15 17.89c5.52-1.52 8.65-6.89 7-12C11.55 4 11.5 2 13 2c3.22 0 5 5.5 5 8 0 6.5-4.2 12-10.49 12C5.11 22 2 22 2 20c0-1.5 1.14-1.55 3.15-2.11" />
      <g clipPath={`url(#${id}-peel)`}>
        <path className="la-banana__fx-peel" d={FRUIT} />
      </g>
      <g clipPath={`url(#${id}-fruit)`}>
        <path className="la-banana__fx-fruit" d={FRUIT} />
      </g>
    </svg>
  )
}

export default BananaIcon
