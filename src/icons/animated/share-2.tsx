import { useId, type SVGProps } from 'react'

export interface Share2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Shared with others: the first node fills up solid and sends a thick pulse down both lines at once, and the
// other two fill solid as it reaches them; all three hold, then open from their middle.
const css = `
.la-share-2 .la-share-2__src, .la-share-2 .la-share-2__fx-src, .la-share-2 .la-share-2__hole-src { transform-box: view-box; transform-origin: 6px 12px; }
.la-share-2 .la-share-2__top, .la-share-2 .la-share-2__fx-top, .la-share-2 .la-share-2__hole-top { transform-box: view-box; transform-origin: 18px 5px; }
.la-share-2 .la-share-2__low, .la-share-2 .la-share-2__fx-low, .la-share-2 .la-share-2__hole-low { transform-box: view-box; transform-origin: 18px 19px; }
.la-share-2 .la-share-2__fx-src, .la-share-2 .la-share-2__fx-top, .la-share-2 .la-share-2__fx-low, .la-share-2 .la-share-2__hole-src, .la-share-2 .la-share-2__hole-top, .la-share-2 .la-share-2__hole-low { transform: scale(0); }
.la-share-2 .la-share-2__fx-down, .la-share-2 .la-share-2__fx-up { opacity: 0; }
.la-share-2:hover .la-share-2__src, .la-share-2.la-on .la-share-2__src { animation: la-share-2-first .95s both; }
.la-share-2:hover .la-share-2__top, .la-share-2.la-on .la-share-2__top, .la-share-2:hover .la-share-2__low, .la-share-2.la-on .la-share-2__low { animation: la-share-2-last .95s both; }
.la-share-2:hover .la-share-2__fx-src, .la-share-2.la-on .la-share-2__fx-src { animation: la-share-2-fill-first .95s both; }
.la-share-2:hover .la-share-2__fx-top, .la-share-2.la-on .la-share-2__fx-top, .la-share-2:hover .la-share-2__fx-low, .la-share-2.la-on .la-share-2__fx-low { animation: la-share-2-fill-last .95s both; }
.la-share-2:hover .la-share-2__fx-down, .la-share-2.la-on .la-share-2__fx-down { animation: la-share-2-down .95s both; }
.la-share-2:hover .la-share-2__fx-up, .la-share-2.la-on .la-share-2__fx-up { animation: la-share-2-up .95s both; }
.la-share-2:hover .la-share-2__hole-src, .la-share-2.la-on .la-share-2__hole-src, .la-share-2:hover .la-share-2__hole-top, .la-share-2.la-on .la-share-2__hole-top, .la-share-2:hover .la-share-2__hole-low, .la-share-2.la-on .la-share-2__hole-low { animation: la-share-2-clear .95s both; }
@keyframes la-share-2-first {
  0% { transform: none; animation-timing-function: linear; }
  4.21% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.79% { transform: scale(1.18); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.95%, 100% { transform: none; }
}
@keyframes la-share-2-last {
  0% { transform: none; animation-timing-function: linear; }
  38.95% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.53% { transform: scale(1.18); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73.68%, 100% { transform: none; }
}
@keyframes la-share-2-fill-first {
  0% { transform: scale(0); animation-timing-function: linear; }
  4.21% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.79% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: scale(0); }
}
@keyframes la-share-2-fill-last {
  0% { transform: scale(0); animation-timing-function: linear; }
  38.95% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.53% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: scale(0); }
}
@keyframes la-share-2-down {
  0% { opacity: 0; stroke-width: 4.5px; stroke-dasharray: .35 2; stroke-dashoffset: 0.3; animation-timing-function: steps(1, end); }
  17.89% { opacity: 1; stroke-width: 4.5px; stroke-dasharray: .35 2; stroke-dashoffset: 0.3; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  42.11% { opacity: 1; stroke-width: 4.5px; stroke-dasharray: .35 2; stroke-dashoffset: -0.95; animation-timing-function: steps(1, end); }
  42.21%, 100% { opacity: 0; stroke-width: 4.5px; stroke-dasharray: .35 2; stroke-dashoffset: -0.95; }
}
@keyframes la-share-2-up {
  0% { opacity: 0; stroke-width: 4.5px; stroke-dasharray: .35 2; stroke-dashoffset: -0.95; animation-timing-function: steps(1, end); }
  17.89% { opacity: 1; stroke-width: 4.5px; stroke-dasharray: .35 2; stroke-dashoffset: -0.95; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  42.11% { opacity: 1; stroke-width: 4.5px; stroke-dasharray: .35 2; stroke-dashoffset: 0.3; animation-timing-function: steps(1, end); }
  42.21%, 100% { opacity: 0; stroke-width: 4.5px; stroke-dasharray: .35 2; stroke-dashoffset: 0.3; }
}
@keyframes la-share-2-clear {
  0% { transform: scale(0); animation-timing-function: linear; }
  76.84% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  99.89% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-share-2 .la-share-2__src, .la-share-2 .la-share-2__top, .la-share-2 .la-share-2__low, .la-share-2 .la-share-2__fx-src, .la-share-2 .la-share-2__fx-top, .la-share-2 .la-share-2__fx-low, .la-share-2 .la-share-2__fx-down, .la-share-2 .la-share-2__fx-up, .la-share-2 .la-share-2__hole-src, .la-share-2 .la-share-2__hole-top, .la-share-2 .la-share-2__hole-low { animation: none !important; } }
`

export function Share2Icon({ size = 24, animate, className, ...props }: Share2IconProps) {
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
      className={`la-share-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-share-2-ink-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle className="la-share-2__hole-src" cx="6" cy="12" r="3" fill="#000" stroke="none" />
          <circle className="la-share-2__hole-top" cx="18" cy="5" r="3" fill="#000" stroke="none" />
          <circle className="la-share-2__hole-low" cx="18" cy="19" r="3" fill="#000" stroke="none" />
        </mask>
      </defs>
      <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
      <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
      <path className="la-share-2__fx-down" pathLength={1} d="M8.59 13.51 15.42 17.49" />
      <path className="la-share-2__fx-up" pathLength={1} d="M15.41 6.51 8.59 10.49" />
      <circle className="la-share-2__top" cx="18" cy="5" r="3" />
      <circle className="la-share-2__src" cx="6" cy="12" r="3" />
      <circle className="la-share-2__low" cx="18" cy="19" r="3" />
      <g fill="currentColor" stroke="none" mask={`url(#la-share-2-ink-${uid})`}>
        <circle className="la-share-2__fx-top" cx="18" cy="5" r="3" />
        <circle className="la-share-2__fx-src" cx="6" cy="12" r="3" />
        <circle className="la-share-2__fx-low" cx="18" cy="19" r="3" />
      </g>
    </svg>
  )
}

export default Share2Icon
