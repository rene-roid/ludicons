import { useId } from 'react'
import type { SVGProps } from 'react'

export interface RollerCoasterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The ride: the posts duck out of the way and a train of three cars is hauled slowly up the lift hill, tips over the
// crest, plunges down the drop, whips round the loop and shoots down out of the far side, while the posts spring
// back up behind it, one after another. The train is a thick dashed stroke that bends along the track.
const css = `
.la-roller-coaster { overflow: visible; }
.la-roller-coaster .la-roller-coaster__fx-train { opacity: 0; stroke-linecap: butt; stroke-width: 5; }
.la-roller-coaster .la-roller-coaster__fx-halo { opacity: 0; stroke-linecap: butt; stroke-width: 7.4; }
.la-roller-coaster:hover .la-roller-coaster__fx-train, .la-roller-coaster.la-on .la-roller-coaster__fx-train { animation: la-roller-coaster-train 1.35s both; }
.la-roller-coaster:hover .la-roller-coaster__fx-halo, .la-roller-coaster.la-on .la-roller-coaster__fx-halo { animation: la-roller-coaster-halo 1.35s both; }
.la-roller-coaster:hover .la-roller-coaster__post-1, .la-roller-coaster.la-on .la-roller-coaster__post-1 { animation: la-roller-coaster-post-1 1.35s both; }
.la-roller-coaster:hover .la-roller-coaster__post-2, .la-roller-coaster.la-on .la-roller-coaster__post-2 { animation: la-roller-coaster-post-2 1.35s both; }
.la-roller-coaster:hover .la-roller-coaster__post-3, .la-roller-coaster.la-on .la-roller-coaster__post-3 { animation: la-roller-coaster-post-3 1.35s both; }
.la-roller-coaster:hover .la-roller-coaster__post-4, .la-roller-coaster.la-on .la-roller-coaster__post-4 { animation: la-roller-coaster-post-4 1.35s both; }
.la-roller-coaster:hover .la-roller-coaster__post-5, .la-roller-coaster.la-on .la-roller-coaster__post-5 { animation: la-roller-coaster-post-5 1.35s both; }
@keyframes la-roller-coaster-train {
  0% { opacity: 1; stroke-dasharray: 3.4 1.2 3.4 1.2 3.4 200; stroke-dashoffset: 0px; animation-timing-function: cubic-bezier(.2, .5, .5, 1); }
  38% { opacity: 1; stroke-dasharray: 3.4 1.2 3.4 1.2 3.4 200; stroke-dashoffset: -30px; animation-timing-function: cubic-bezier(.7, 0, .9, .7); }
  54% { opacity: 1; stroke-dasharray: 3.4 1.2 3.4 1.2 3.4 200; stroke-dashoffset: -46px; animation-timing-function: cubic-bezier(.3, .3, .8, .8); }
  92% { opacity: 1; stroke-dasharray: 3.4 1.2 3.4 1.2 3.4 200; stroke-dashoffset: -105px; animation-timing-function: steps(1, end); }
  92.1%, 100% { opacity: 0; stroke-dasharray: 3.4 1.2 3.4 1.2 3.4 200; stroke-dashoffset: -105px; }
}
@keyframes la-roller-coaster-halo {
  0% { opacity: 1; stroke-dasharray: 15 200; stroke-dashoffset: 1.2px; animation-timing-function: cubic-bezier(.2, .5, .5, 1); }
  38% { opacity: 1; stroke-dasharray: 15 200; stroke-dashoffset: -28.8px; animation-timing-function: cubic-bezier(.7, 0, .9, .7); }
  54% { opacity: 1; stroke-dasharray: 15 200; stroke-dashoffset: -44.8px; animation-timing-function: cubic-bezier(.3, .3, .8, .8); }
  92% { opacity: 1; stroke-dasharray: 15 200; stroke-dashoffset: -103.8px; animation-timing-function: steps(1, end); }
  92.1%, 100% { opacity: 0; stroke-dasharray: 15 200; stroke-dashoffset: -103.8px; }
}
@keyframes la-roller-coaster-post-1 {
  0%, 0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  9% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  9.1%, 58% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  58.1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-roller-coaster-post-2 {
  0%, 2% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  11% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  11.1%, 63% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  63.1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-roller-coaster-post-3 {
  0%, 4% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  13% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  13.1%, 68% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  68.1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  78%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-roller-coaster-post-4 {
  0%, 6% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  14% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  14.1%, 84% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  84.1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-roller-coaster-post-5 {
  0%, 6% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  14% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  14.1%, 80% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  80.1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-roller-coaster .la-roller-coaster__fx-train, .la-roller-coaster .la-roller-coaster__fx-halo, .la-roller-coaster .la-roller-coaster__post-1, .la-roller-coaster .la-roller-coaster__post-2, .la-roller-coaster .la-roller-coaster__post-3, .la-roller-coaster .la-roller-coaster__post-4, .la-roller-coaster .la-roller-coaster__post-5 { animation: none !important; } }
`

export function RollerCoasterIcon({ size = 24, animate, className, ...props }: RollerCoasterIconProps) {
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
      className={`la-roller-coaster${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* clears a thin gap round the train so that it stands out from the track */}
        <mask id={`la-roller-coaster-clear-${uid}`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path fill="#fff" stroke="none" d="M-6-6h36v36H-6z" />
          <path className="la-roller-coaster__fx-halo" stroke="#000" d="M2 34V9a4 4 0 0 1 4-4c2 0 4 1.33 6 4s4 4 6 4a4 4 0 1 0-4-4c0 2.2 1.8 4 4 4a4 4 0 0 0 4-4v25" />
        </mask>
        <clipPath id={`la-roller-coaster-ground-${uid}`}>
          <rect x="-6" y="-6" width="36" height="26" />
        </clipPath>
      </defs>
      <g mask={`url(#la-roller-coaster-clear-${uid})`}>
        <path className="la-roller-coaster__post-1" pathLength={1} d="M6 19V5" />
        <path className="la-roller-coaster__post-2" pathLength={1} d="M10 19V6.8" />
        <path className="la-roller-coaster__post-3" pathLength={1} d="M14 19v-7.8" />
        <path className="la-roller-coaster__post-4" pathLength={1} d="M18 5v4" />
        <path className="la-roller-coaster__post-5" pathLength={1} d="M18 19v-6" />
        <path d="M22 19V9" />
        <path d="M2 19V9a4 4 0 0 1 4-4c2 0 4 1.33 6 4s4 4 6 4a4 4 0 1 0-3-6.65" />
      </g>
      {/* the clip hides the train while it is below ground level */}
      <g clipPath={`url(#la-roller-coaster-ground-${uid})`}>
        <path className="la-roller-coaster__fx-train" d="M2 34V9a4 4 0 0 1 4-4c2 0 4 1.33 6 4s4 4 6 4a4 4 0 1 0-4-4c0 2.2 1.8 4 4 4a4 4 0 0 0 4-4v25" />
      </g>
    </svg>
  )
}

export default RollerCoasterIcon
