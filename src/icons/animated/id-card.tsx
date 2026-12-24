import { type SVGProps, useId } from 'react'

export interface IdCardIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A new holder: the photo drops out of the card and the details are wiped; the new person comes up into the photo, head
// first and shoulders just behind, and then the two lines of details are written in beside them.
const css = `
.la-id-card:hover .la-id-card__head, .la-id-card.la-on .la-id-card__head { animation: la-id-card-head .85s both; }
.la-id-card:hover .la-id-card__shoulders, .la-id-card.la-on .la-id-card__shoulders { animation: la-id-card-shoulders .85s both; }
.la-id-card:hover .la-id-card__line-a, .la-id-card.la-on .la-id-card__line-a { animation: la-id-card-line-a .85s both; }
.la-id-card:hover .la-id-card__line-b, .la-id-card.la-on .la-id-card__line-b { animation: la-id-card-line-b .85s both; }
@keyframes la-id-card-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  24.706% { transform: translateY(13px); animation-timing-function: steps(1, end); }
  30.588% { transform: translateY(13px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69.412%, 100% { transform: none; }
}
@keyframes la-id-card-shoulders {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  24.706% { transform: translateY(13px); animation-timing-function: steps(1, end); }
  36.471% { transform: translateY(6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76.471%, 100% { transform: none; }
}
@keyframes la-id-card-line-a {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15.294% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  15.412% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  58.824% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: .98; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  82.353%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-id-card-line-b {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22.353% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  22.471% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  71.765% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: .98; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95.294%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-id-card .la-id-card__head, .la-id-card .la-id-card__shoulders, .la-id-card .la-id-card__line-a, .la-id-card .la-id-card__line-b { animation: none !important; } }
`

export function IdCardIcon({ size = 24, animate, className, ...props }: IdCardIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-id-card${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-id-card-card-${uid}`}>
          <rect x="2" y="5" width="20" height="14" rx="2" />
        </clipPath>
      </defs>
      <g clipPath={`url(#la-id-card-card-${uid})`}>
        <path className="la-id-card__shoulders" d="M13 19a4 4 0 0 0-8 0" />
        <circle className="la-id-card__head" cx="9" cy="12" r="3" />
      </g>
      <path className="la-id-card__line-a" d="M16 10h2" pathLength={1} />
      <path className="la-id-card__line-b" d="M16 14h2" pathLength={1} />
      <rect x="2" y="5" width="20" height="14" rx="2" />
    </svg>
  )
}

export default IdCardIcon
