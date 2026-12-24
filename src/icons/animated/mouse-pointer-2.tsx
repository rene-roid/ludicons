import { type SVGProps, useId } from 'react'

export interface MousePointer2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Freehand: the pointer pulls itself together, turns solid and draws a heart in one go, right round from the tip back to the tip; a
// click, and the heart fills up and beats, lub-dub; then it is gone and the pointer is itself again.
// Its line is made thicker as it gets smaller, so it always looks two pixels wide. The pointer, drawn fatter in a mask, keeps a clear edge.
const css = `
.la-mouse-pointer-2 .la-mouse-pointer-2__pointer { transform-box: view-box; transform-origin: 3px 3px; }
.la-mouse-pointer-2 .la-mouse-pointer-2__fx-heart { opacity: 0; transform-box: view-box; transform-origin: 8.5px 9.0px; }
.la-mouse-pointer-2 .la-mouse-pointer-2__fx-heart-full { opacity: 0; }
.la-mouse-pointer-2:hover .la-mouse-pointer-2__pointer, .la-mouse-pointer-2.la-on .la-mouse-pointer-2__pointer { animation: la-mouse-pointer-2-pointer 1.4s both; }
.la-mouse-pointer-2:hover .la-mouse-pointer-2__press, .la-mouse-pointer-2.la-on .la-mouse-pointer-2__press { animation: la-mouse-pointer-2-press 1.4s both; }
.la-mouse-pointer-2:hover .la-mouse-pointer-2__fx-heart, .la-mouse-pointer-2.la-on .la-mouse-pointer-2__fx-heart { animation: la-mouse-pointer-2-heart 1.4s both; }
.la-mouse-pointer-2:hover .la-mouse-pointer-2__fx-heart-full, .la-mouse-pointer-2.la-on .la-mouse-pointer-2__fx-heart-full { animation: la-mouse-pointer-2-heart-full 1.4s both; }
@keyframes la-mouse-pointer-2-pointer {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.71% { transform: translate(0px, 0px) scale(0.42); stroke-width: 4.52; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.57% { transform: translate(5.5px, 10.8px) scale(0.42); stroke-width: 4.52; animation-timing-function: linear; }
  21.43% { transform: translate(3.4px, 9px) scale(0.42); stroke-width: 4.52; animation-timing-function: linear; }
  24.29% { transform: translate(1.5px, 6.9px) scale(0.42); stroke-width: 4.52; animation-timing-function: linear; }
  27.14% { transform: translate(0.3px, 4.5px) scale(0.42); stroke-width: 4.52; animation-timing-function: linear; }
  30% { transform: translate(0.8px, 1.9px) scale(0.42); stroke-width: 4.52; animation-timing-function: linear; }
  32.86% { transform: translate(3.3px, 0.8px) scale(0.42); stroke-width: 4.52; animation-timing-function: linear; }
  35.71% { transform: translate(5.5px, 2.2px) scale(0.42); stroke-width: 4.52; animation-timing-function: linear; }
  38.57% { transform: translate(7.7px, 0.8px) scale(0.42); stroke-width: 4.52; animation-timing-function: linear; }
  41.43% { transform: translate(10.2px, 1.9px) scale(0.42); stroke-width: 4.52; animation-timing-function: linear; }
  44.29% { transform: translate(10.7px, 4.5px) scale(0.42); stroke-width: 4.52; animation-timing-function: linear; }
  47.14% { transform: translate(9.5px, 6.9px) scale(0.42); stroke-width: 4.52; animation-timing-function: linear; }
  50% { transform: translate(7.6px, 9px) scale(0.42); stroke-width: 4.52; animation-timing-function: linear; }
  52.86%, 71.43% { transform: translate(5.5px, 10.8px) scale(0.42); stroke-width: 4.52; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.86%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-mouse-pointer-2-press {
  0% { fill: transparent; animation-timing-function: steps(1, end); }
  10.71% { fill: currentColor; animation-timing-function: steps(1, end); }
  75%, 100% { fill: transparent; }
}
@keyframes la-mouse-pointer-2-heart {
  0% { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  18.57% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: linear; }
  52.86% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.14% { opacity: 1; transform: scale(1.12); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62.14% { opacity: 1; transform: scale(.94); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66.43% { opacity: 1; transform: scale(1.12); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.86% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80.71% { opacity: 1; transform: scale(.1); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  80.79%, 100% { opacity: 0; transform: scale(.1); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-mouse-pointer-2-heart-full {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  52.86% { opacity: 1; animation-timing-function: steps(1, end); }
  80.79%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-mouse-pointer-2 .la-mouse-pointer-2__pointer, .la-mouse-pointer-2 .la-mouse-pointer-2__press, .la-mouse-pointer-2 .la-mouse-pointer-2__fx-heart, .la-mouse-pointer-2 .la-mouse-pointer-2__fx-heart-full { animation: none !important; } }
`

export function MousePointer2Icon({ size = 24, animate, className, ...props }: MousePointer2IconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const haloId = `la-mouse-pointer-2-halo-${uid}`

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
      className={`la-mouse-pointer-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={haloId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g className="la-mouse-pointer-2__pointer">
            <path fill="black" stroke="black" strokeWidth={9} d="M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${haloId})`}>
        <g className="la-mouse-pointer-2__fx-heart">
          <path className="la-mouse-pointer-2__fx-heart-line" pathLength={1} d="M8.5 13.78C6.32 11.86 3.25 9.68 3.25 6.74C3.25 5.07 4.53 3.79 6.07 3.79C7.09 3.79 7.99 4.3 8.5 5.2C9.01 4.3 9.91 3.79 10.93 3.79C12.47 3.79 13.75 5.07 13.75 6.74C13.75 9.68 10.68 11.86 8.5 13.78z" />
          <path className="la-mouse-pointer-2__fx-heart-full" fill="currentColor" d="M8.5 13.78C6.32 11.86 3.25 9.68 3.25 6.74C3.25 5.07 4.53 3.79 6.07 3.79C7.09 3.79 7.99 4.3 8.5 5.2C9.01 4.3 9.91 3.79 10.93 3.79C12.47 3.79 13.75 5.07 13.75 6.74C13.75 9.68 10.68 11.86 8.5 13.78z" />
        </g>
      </g>
      <g className="la-mouse-pointer-2__pointer">
        <path className="la-mouse-pointer-2__press" d="M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z" />
      </g>
    </svg>
  )
}

export default MousePointer2Icon
