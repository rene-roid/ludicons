import { useId, type SVGProps } from 'react'

export interface ArchiveArrowDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Filed in: the lid pops up and the arrow is lifted out, then it dives back into the box from under the lid and bounces, the box squashes under the weight, the lid slams back on and the air it traps puffs out of the seam.
const css = `
.la-archive-arrow-down { overflow: visible; }
.la-archive-arrow-down__lid { transform-box: fill-box; transform-origin: center; }
.la-archive-arrow-down__box { transform-box: view-box; transform-origin: 12px 21px; }
.la-archive-arrow-down__fx-puff-l, .la-archive-arrow-down__fx-puff-r, .la-archive-arrow-down__fx-puff-l2, .la-archive-arrow-down__fx-puff-r2 { opacity: 0; }
.la-archive-arrow-down:hover .la-archive-arrow-down__lid, .la-archive-arrow-down.la-on .la-archive-arrow-down__lid { animation: la-archive-arrow-down-lid 1.1s both; }
.la-archive-arrow-down:hover .la-archive-arrow-down__box, .la-archive-arrow-down.la-on .la-archive-arrow-down__box { animation: la-archive-arrow-down-box 1.1s ease-in-out both; }
.la-archive-arrow-down:hover .la-archive-arrow-down__arrow, .la-archive-arrow-down.la-on .la-archive-arrow-down__arrow { animation: la-archive-arrow-down-drop 1.1s both; }
.la-archive-arrow-down:hover .la-archive-arrow-down__fx-puff-l, .la-archive-arrow-down.la-on .la-archive-arrow-down__fx-puff-l { animation: la-archive-arrow-down-slam-l .45s .72s ease-out both; }
.la-archive-arrow-down:hover .la-archive-arrow-down__fx-puff-r, .la-archive-arrow-down.la-on .la-archive-arrow-down__fx-puff-r { animation: la-archive-arrow-down-slam-r .45s .75s ease-out both; }
@keyframes la-archive-arrow-down-lid {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14% { transform: translateY(-4px) rotate(-10deg); animation-timing-function: ease-in-out; }
  50% { transform: translateY(-4.4px) rotate(6deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64% { transform: none; animation-timing-function: ease-out; }
  72% { transform: translateY(-1px) rotate(-2.5deg); animation-timing-function: ease-in; }
  80%, 100% { transform: none; }
}
@keyframes la-archive-arrow-down-box {
  0%, 34%, 58%, 100% { transform: none; }
  42% { transform: scale(1.05, .93); }
  50% { transform: scale(.98, 1.02); }
  66% { transform: scale(1.04, .95); }
  76% { transform: scale(.99, 1.01); }
  86% { transform: none; }
}
@keyframes la-archive-arrow-down-drop {
  0%   { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  14%, 20% { transform: translateY(-14px); animation-timing-function: cubic-bezier(.4, 0, 1, .6); }
  42%  { transform: translateY(.6px); animation-timing-function: ease-out; }
  54%  { transform: translateY(-2.4px); animation-timing-function: ease-in; }
  64%  { transform: none; animation-timing-function: ease-out; }
  70%  { transform: translateY(-.5px); animation-timing-function: ease-in; }
  76%, 100% { transform: none; }
}
@keyframes la-archive-arrow-down-wisp-l {
  0%   { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; }
  12%  { opacity: 1; }
  45%  { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 0; transform: translate(-1.6px, -1px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; }
}
@keyframes la-archive-arrow-down-wisp-r {
  0%   { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; }
  12%  { opacity: 1; }
  45%  { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 0; transform: translate(1.6px, -1px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; }
}
@keyframes la-archive-arrow-down-puff {
  0%   { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  12%  { opacity: 1; }
  45%  { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@keyframes la-archive-arrow-down-slam-l {
  0%   { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; }
  12%  { opacity: 1; }
  45%  { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 0; transform: translate(-1.4px, 0.8px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; }
}
@keyframes la-archive-arrow-down-slam-r {
  0%   { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; }
  12%  { opacity: 1; }
  45%  { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 0; transform: translate(1.4px, 0.8px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; }
}
@media (prefers-reduced-motion: reduce) { .la-archive-arrow-down .la-archive-arrow-down__lid, .la-archive-arrow-down .la-archive-arrow-down__box, .la-archive-arrow-down .la-archive-arrow-down__arrow, .la-archive-arrow-down .la-archive-arrow-down__fx-puff-l, .la-archive-arrow-down .la-archive-arrow-down__fx-puff-r { animation: none !important; } }
`

export function ArchiveArrowDownIcon({ size = 24, animate, className, ...props }: ArchiveArrowDownIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const insideId = `la-archive-arrow-down-inside-${uid}`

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
      className={`la-archive-arrow-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={insideId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="9" width="24" height="15" fill="white" />
        </mask>
      </defs>
      <g className="la-archive-arrow-down__box">
        <path d="M20 8v11a2 2 0 0 1-2 2h-.343" />
        <path d="M4 8v11a2 2 0 0 0 2 2h.343" />
        <g mask={`url(#${insideId})`}>
          <g className="la-archive-arrow-down__arrow">
            <path d="M12 13v8" />
            <path d="m9 18 3 3 3-3" />
          </g>
        </g>
      </g>
      <rect className="la-archive-arrow-down__lid" x="2" y="3" width="20" height="5" rx="1" />
      <path className="la-archive-arrow-down__fx-puff-l" pathLength={1} strokeWidth={1.5} d="M1.7 10.4c-1 .1-1.6.7-1.5 1.5.1.7.9.9 1.3.4" />
      <path className="la-archive-arrow-down__fx-puff-r" pathLength={1} strokeWidth={1.5} d="M22.3 10.4c1 .1 1.6.7 1.5 1.5-.1.7-.9.9-1.3.4" />
    </svg>
  )
}

export default ArchiveArrowDownIcon
