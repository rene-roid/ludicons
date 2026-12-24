import { type SVGProps } from 'react'

export interface ArchiveArrowUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Bursting out: the arrow pushes up from inside and lifts the lid off with a puff of air; it sinks back and the lid closes.
const css = `
.la-archive-arrow-up { overflow: visible; }
.la-archive-arrow-up__lid { transform-box: fill-box; transform-origin: center; }
.la-archive-arrow-up__box { transform-box: view-box; transform-origin: 12px 21px; }
.la-archive-arrow-up__fx-puff-l, .la-archive-arrow-up__fx-puff-r, .la-archive-arrow-up__fx-puff-l2, .la-archive-arrow-up__fx-puff-r2 { opacity: 0; }
.la-archive-arrow-up__arrow { transform-box: fill-box; transform-origin: 50% 100%; }
.la-archive-arrow-up:hover .la-archive-arrow-up__arrow, .la-archive-arrow-up.la-on .la-archive-arrow-up__arrow { animation: la-archive-arrow-up-punch .9s both; }
.la-archive-arrow-up:hover .la-archive-arrow-up__lid, .la-archive-arrow-up.la-on .la-archive-arrow-up__lid { animation: la-archive-arrow-up-knock .9s both; }
.la-archive-arrow-up:hover .la-archive-arrow-up__box, .la-archive-arrow-up.la-on .la-archive-arrow-up__box { animation: la-archive-arrow-up-box .9s ease-in-out both; }
.la-archive-arrow-up:hover .la-archive-arrow-up__fx-puff-l, .la-archive-arrow-up.la-on .la-archive-arrow-up__fx-puff-l { animation: la-archive-arrow-up-wisp-l .26s .15s ease-out both; }
.la-archive-arrow-up:hover .la-archive-arrow-up__fx-puff-r, .la-archive-arrow-up.la-on .la-archive-arrow-up__fx-puff-r { animation: la-archive-arrow-up-wisp-r .26s .17s ease-out both; }
@keyframes la-archive-arrow-up-punch {
  0% { transform: none; animation-timing-function: ease-in; }
  10% { transform: translateY(.8px) scaleY(.92); animation-timing-function: cubic-bezier(.3, .5, .3, 1); }
  30%, 44% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-archive-arrow-up-knock {
  0%, 16% { transform: none; animation-timing-function: cubic-bezier(.3, .5, .3, 1); }
  36%, 46% { transform: translateY(-4.5px) rotate(11deg); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-archive-arrow-up-box {
  0%, 40%, 100% { transform: none; }
  10% { transform: scale(1.03, .96); }
  22% { transform: scale(.98, 1.03); }
}
@keyframes la-archive-arrow-up-wisp-l {
  0%   { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; }
  12%  { opacity: 1; }
  45%  { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 0; transform: translate(-1.6px, -1px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; }
}
@keyframes la-archive-arrow-up-wisp-r {
  0%   { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; }
  12%  { opacity: 1; }
  45%  { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 0; transform: translate(1.6px, -1px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; }
}
@media (prefers-reduced-motion: reduce) { .la-archive-arrow-up .la-archive-arrow-up__lid, .la-archive-arrow-up .la-archive-arrow-up__arrow, .la-archive-arrow-up .la-archive-arrow-up__box, .la-archive-arrow-up .la-archive-arrow-up__fx-puff-l, .la-archive-arrow-up .la-archive-arrow-up__fx-puff-r { animation: none !important; } }
`

export function ArchiveArrowUpIcon({ size = 24, animate, className, ...props }: ArchiveArrowUpIconProps) {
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
      className={`la-archive-arrow-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-archive-arrow-up__box">
        <path d="M20 8v11a2 2 0 0 1-2 2h-2" />
        <path d="M4 8v11a2 2 0 0 0 2 2h2" />
        <g className="la-archive-arrow-up__arrow">
          <path d="M12 13v8" />
          <path d="m9 16 3-3 3 3" />
        </g>
      </g>
      <rect className="la-archive-arrow-up__lid" x="2" y="3" width="20" height="5" rx="1" />
      <path className="la-archive-arrow-up__fx-puff-l" pathLength={1} strokeWidth={1.5} d="M2.2 6.6c-1-.1-1.6-.8-1.5-1.6.1-.7.9-.9 1.3-.4" />
      <path className="la-archive-arrow-up__fx-puff-r" pathLength={1} strokeWidth={1.5} d="M21.8 6.6c1-.1 1.6-.8 1.5-1.6-.1-.7-.9-.9-1.3-.4" />
    </svg>
  )
}

export default ArchiveArrowUpIcon
