import { type SVGProps } from 'react'

export interface ArchiveIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Overstuffed: the box is squeezed from both sides, the lid pops straight off with a wobble while air puffs out of the seam, then the lid drops back on and the box thuds.
const css = `
.la-archive { overflow: visible; }
.la-archive__lid { transform-box: fill-box; transform-origin: center; }
.la-archive__box { transform-box: view-box; transform-origin: 12px 21px; }
.la-archive__fx-puff-l, .la-archive__fx-puff-r, .la-archive__fx-puff-l2, .la-archive__fx-puff-r2 { opacity: 0; }
.la-archive:hover .la-archive__box, .la-archive.la-on .la-archive__box { animation: la-archive-squeeze 1s ease-in-out both; }
.la-archive:hover .la-archive__lid, .la-archive.la-on .la-archive__lid { animation: la-archive-pop 1s both; }
.la-archive:hover .la-archive__fx-puff-l, .la-archive.la-on .la-archive__fx-puff-l { animation: la-archive-wisp-l .5s .27s ease-out both; }
.la-archive:hover .la-archive__fx-puff-r, .la-archive.la-on .la-archive__fx-puff-r { animation: la-archive-wisp-r .5s .3s ease-out both; }
.la-archive:hover .la-archive__fx-puff-l2, .la-archive.la-on .la-archive__fx-puff-l2 { animation: la-archive-puff .45s .32s ease-out both; }
.la-archive:hover .la-archive__fx-puff-r2, .la-archive.la-on .la-archive__fx-puff-r2 { animation: la-archive-puff .45s .35s ease-out both; }
@keyframes la-archive-squeeze {
  0%, 100% { transform: none; }
  8% { transform: scale(1.03, .97); }
  20%, 28% { transform: scale(.85, 1.06); }
  42% { transform: scale(1.06, .96); }
  54% { transform: none; }
  66% { transform: scale(1.04, .95); }
  76% { transform: scale(.99, 1.01); }
  86% { transform: none; }
}
@keyframes la-archive-pop {
  0%, 22% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36% { transform: translateY(-4.5px) rotate(-12deg); }
  48% { transform: translateY(-5px) rotate(8deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64% { transform: none; animation-timing-function: ease-out; }
  73% { transform: translateY(-1.2px) rotate(-3deg); animation-timing-function: ease-in; }
  82%, 100% { transform: none; }
}
@keyframes la-archive-wisp-l {
  0%   { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; }
  12%  { opacity: 1; }
  45%  { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 0; transform: translate(-1.6px, -1px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; }
}
@keyframes la-archive-wisp-r {
  0%   { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; }
  12%  { opacity: 1; }
  45%  { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 0; transform: translate(1.6px, -1px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; }
}
@keyframes la-archive-puff {
  0%   { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  12%  { opacity: 1; }
  45%  { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-archive .la-archive__lid, .la-archive .la-archive__box, .la-archive .la-archive__fx-puff-l, .la-archive .la-archive__fx-puff-r, .la-archive .la-archive__fx-puff-l2, .la-archive .la-archive__fx-puff-r2 { animation: none !important; } }
`

export function ArchiveIcon({ size = 24, animate, className, ...props }: ArchiveIconProps) {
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
      className={`la-archive${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-archive__box">
        <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" />
        <path d="M10 12h4" />
      </g>
      <rect className="la-archive__lid" width="20" height="5" x="2" y="3" rx="1" />
      <path className="la-archive__fx-puff-l" pathLength={1} strokeWidth={1.5} d="M2.2 6.6c-1-.1-1.6-.8-1.5-1.6.1-.7.9-.9 1.3-.4" />
      <path className="la-archive__fx-puff-r" pathLength={1} strokeWidth={1.5} d="M21.8 6.6c1-.1 1.6-.8 1.5-1.6-.1-.7-.9-.9-1.3-.4" />
      <path className="la-archive__fx-puff-l2" pathLength={1} strokeWidth={1.5} d="M8 7c-.6-.9-.8-1.9-.5-2.9" />
      <path className="la-archive__fx-puff-r2" pathLength={1} strokeWidth={1.5} d="M16 7c.6-.9.8-1.9.5-2.9" />
    </svg>
  )
}

export default ArchiveIcon
