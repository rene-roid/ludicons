import { type SVGProps, useId } from 'react'

export interface LibraryBigIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Browsing: a finger runs along the spines and each one lights up solid; the last book is the one. It stands up straight,
// turns to show the star on its cover, turns back and flops against the row again.
const css = `
.la-library-big .la-library-big__star { transform: scale(0); }
.la-library-big .la-library-big__lean { transform-box: view-box; transform-origin: 15.75px 12px; }
.la-library-big .la-library-big__fx-solid { opacity: 0; }
.la-library-big .la-library-big__fx-one { opacity: 0; }
.la-library-big .la-library-big__fx-two { opacity: 0; }
.la-library-big .la-library-big__fx-cover { opacity: 0; transform-box: view-box; transform-origin: 18.1px 12px; }
.la-library-big .la-library-big__star { transform-box: view-box; transform-origin: 18.1px 11px; }
.la-library-big:hover .la-library-big__lean, .la-library-big.la-on .la-library-big__lean { animation: la-library-big-lean 1.12s both; }
.la-library-big:hover .la-library-big__fx-solid, .la-library-big.la-on .la-library-big__fx-solid { animation: la-library-big-solid 1.12s both; }
.la-library-big:hover .la-library-big__fx-one, .la-library-big.la-on .la-library-big__fx-one { animation: la-library-big-one 1.12s both; }
.la-library-big:hover .la-library-big__fx-two, .la-library-big.la-on .la-library-big__fx-two { animation: la-library-big-two 1.12s both; }
.la-library-big:hover .la-library-big__fx-cover, .la-library-big.la-on .la-library-big__fx-cover { animation: la-library-big-cover 1.12s both; }
.la-library-big:hover .la-library-big__star, .la-library-big.la-on .la-library-big__star { animation: la-library-big-star 1.12s both; }
@keyframes la-library-big-lean {
  0% { opacity: 1; transform: none; animation-timing-function: linear; }
  17.86% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30.36% { opacity: 1; transform: translateX(2.3px) rotate(20deg); animation-timing-function: steps(1, end); }
  30.45% { opacity: 0; transform: translateX(2.3px) rotate(20deg); animation-timing-function: steps(1, end); }
  73.21% { opacity: 1; transform: translateX(2.3px) rotate(20deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87.5% { opacity: 1; transform: none; animation-timing-function: linear; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-library-big-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17.86% { opacity: 1; animation-timing-function: steps(1, end); }
  87.5% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-library-big-one {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.52% { opacity: 1; animation-timing-function: steps(1, end); }
  10.71% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-library-big-two {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9.82% { opacity: 1; animation-timing-function: steps(1, end); }
  19.64% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-library-big-cover {
  0% { opacity: 0; transform: scaleX(.65); animation-timing-function: steps(1, end); }
  30.36% { opacity: 1; transform: scaleX(.65); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.07% { opacity: 1; transform: none; animation-timing-function: linear; }
  66.07% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.21% { opacity: 1; transform: scaleX(.65); animation-timing-function: steps(1, end); }
  73.3% { opacity: 0; transform: scaleX(.65); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scaleX(.65); }
}
@keyframes la-library-big-star {
  0% { transform: scale(0); animation-timing-function: linear; }
  33.93% { transform: scale(0) rotate(-70deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { transform: none; animation-timing-function: linear; }
  64.29% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  71.43% { transform: scale(0); animation-timing-function: linear; }
  100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-library-big .la-library-big__lean, .la-library-big .la-library-big__fx-solid, .la-library-big .la-library-big__fx-one, .la-library-big .la-library-big__fx-two, .la-library-big .la-library-big__fx-cover, .la-library-big .la-library-big__star { animation: none !important; } }
`

export function LibraryBigIcon({ size = 24, animate, className, ...props }: LibraryBigIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const starId = `la-library-big-star-${uid}`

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
      className={`la-library-big${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={starId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path className="la-library-big__star" fill="black" stroke="black" strokeWidth={.6} d="m18.1 7.5 1.06 2.04 2.27.38-1.61 1.64.34 2.27-2.06-1.03-2.06 1.03.34-2.27-1.61-1.64 2.27-.38z" />
        </mask>
      </defs>
      <path className="la-library-big__fx-one" fill="currentColor" stroke="none" d="M7 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h3z" />
      <path className="la-library-big__fx-two" fill="currentColor" stroke="none" d="M7 3h3a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H7z" />
      <rect width="8" height="18" x="3" y="3" rx="1" />
      <path d="M7 3v18" />
      <g className="la-library-big__lean">
        <path d="M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z" />
        <path className="la-library-big__fx-solid" fill="currentColor" d="M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z" />
      </g>
      <g mask={`url(#${starId})`}>
        <rect className="la-library-big__fx-cover" width="9.2" height="19" x="13.5" y="2.5" rx="1.5" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default LibraryBigIcon
