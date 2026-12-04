import { useId, type SVGProps } from 'react'

export interface BananaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Banana launcher: the peel squeezes down and fires the whole banana out of itself, up and out through the
// top of the frame, spinning (breaking out is the story, so overflow is visible). The empty peel stays put and
// recoils, then a fresh banana grows up out of it, swaying, swells a touch past full size and settles.
// While it plays, the fruit outline is split along the peel's edge into two clipped __fx stand-ins (the peel's
// cup, which stays, and the fruit above it, which regrows); together they are exactly the original path.
const css = `
.la-banana { overflow: visible; }
.la-banana .la-banana__crouch { transform-box: view-box; transform-origin: 12px 22px; }
.la-banana .la-banana__fx-shot { transform-box: view-box; transform-origin: 12px 12px; opacity: 0; }
.la-banana .la-banana__fx-peel { opacity: 0; }
.la-banana .la-banana__fx-fruit { transform-box: view-box; transform-origin: 14px 15px; opacity: 0; }
.la-banana:hover .la-banana__crouch, .la-banana.la-on .la-banana__crouch { animation: la-banana-crouch 1.2s both; }
.la-banana:hover .la-banana__whole, .la-banana.la-on .la-banana__whole { animation: la-banana-hide 1.2s both; }
.la-banana:hover .la-banana__fx-peel, .la-banana.la-on .la-banana__fx-peel { animation: la-banana-show 1.2s both; }
.la-banana:hover .la-banana__fx-shot, .la-banana.la-on .la-banana__fx-shot { animation: la-banana-shot 1.2s both; }
.la-banana:hover .la-banana__fx-fruit, .la-banana.la-on .la-banana__fx-fruit { animation: la-banana-grow 1.2s both; }
@keyframes la-banana-crouch {
  0% { transform: none; animation-timing-function: ease-in-out; }
  13% { transform: scale(1.05, .86); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19% { transform: scale(.96, 1.06); animation-timing-function: ease-in-out; }
  26% { transform: scale(1.02, .97); animation-timing-function: ease-in-out; }
  33%, 100% { transform: none; }
}
@keyframes la-banana-hide {
  0%, 12% { opacity: 1; animation-timing-function: steps(1, end); }
  13%, 88% { opacity: 0; animation-timing-function: steps(1, end); }
  89%, 100% { opacity: 1; }
}
@keyframes la-banana-show {
  0%, 12% { opacity: 0; animation-timing-function: steps(1, end); }
  13%, 88% { opacity: 1; animation-timing-function: steps(1, end); }
  89%, 100% { opacity: 0; }
}
@keyframes la-banana-shot {
  0%, 12% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  13% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, .6, .5, 1); }
  25% { opacity: 1; transform: translate(6px, -12px) rotate(28deg); animation-timing-function: linear; }
  34% { opacity: 0; transform: translate(7px, -24px) rotate(70deg) scale(.85); animation-timing-function: steps(1, end); }
  35%, 100% { opacity: 0; transform: none; }
}
@keyframes la-banana-grow {
  0%, 12% { opacity: 0; transform: translateY(11px) scale(.6) rotate(-14deg); animation-timing-function: steps(1, end); }
  13%, 36% { opacity: 1; transform: translateY(11px) scale(.6) rotate(-14deg); animation-timing-function: cubic-bezier(.3, .7, .5, 1); }
  58% { opacity: 1; transform: scale(.99, 1.05) rotate(5deg); animation-timing-function: ease-in-out; }
  68% { opacity: 1; transform: scale(1.01, .97) rotate(-2.5deg); animation-timing-function: ease-in-out; }
  77% { opacity: 1; transform: scale(1, 1.01) rotate(1deg); animation-timing-function: ease-in-out; }
  85%, 88% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  89%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-banana .la-banana__crouch, .la-banana .la-banana__whole, .la-banana .la-banana__fx-peel, .la-banana .la-banana__fx-shot, .la-banana .la-banana__fx-fruit { animation: none !important; } }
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
      <g className="la-banana__crouch">
        <path d="M4 13c3.5-2 8-2 10 2a5.5 5.5 0 0 1 8 5" />
        <path className="la-banana__whole" d="M5.15 17.89c5.52-1.52 8.65-6.89 7-12C11.55 4 11.5 2 13 2c3.22 0 5 5.5 5 8 0 6.5-4.2 12-10.49 12C5.11 22 2 22 2 20c0-1.5 1.14-1.55 3.15-2.11" />
        <g clipPath={`url(#${id}-peel)`}>
          <path className="la-banana__fx-peel" d={FRUIT} />
        </g>
        <g clipPath={`url(#${id}-fruit)`}>
          <path className="la-banana__fx-fruit" d={FRUIT} />
        </g>
        <path className="la-banana__fx-shot" d={FRUIT} />
      </g>
    </svg>
  )
}

export default BananaIcon
