import { type SVGProps } from 'react'

export interface ArchiveArrowUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The arrow pushes up from inside the box and knocks the lid up off the box twice, the second knock weaker.
const css = `
.la-archive-arrow-up__box { transform-box: view-box; transform-origin: 12px 21px; }
.la-archive-arrow-up:hover .la-archive-arrow-up__arrow, .la-archive-arrow-up.la-on .la-archive-arrow-up__arrow { animation: la-archive-arrow-up-push .9s both; }
.la-archive-arrow-up:hover .la-archive-arrow-up__lid, .la-archive-arrow-up.la-on .la-archive-arrow-up__lid { animation: la-archive-arrow-up-knock .9s both; }
.la-archive-arrow-up:hover .la-archive-arrow-up__box, .la-archive-arrow-up.la-on .la-archive-arrow-up__box { animation: la-archive-arrow-up-box .9s ease-in-out both; }
@keyframes la-archive-arrow-up-push {
  0%   { transform: none; animation-timing-function: ease-in; }
  18%  { transform: translateY(-2.6px); animation-timing-function: ease-in-out; }
  38%  { transform: none; animation-timing-function: ease-in; }
  52%  { transform: translateY(-1.8px); animation-timing-function: ease-in-out; }
  72%, 100% { transform: none; }
}
@keyframes la-archive-arrow-up-knock {
  0%, 16% { transform: none; animation-timing-function: ease-out; }
  28% { transform: translateY(-2px); animation-timing-function: ease-in; }
  40% { transform: none; animation-timing-function: ease-out; }
  50% { transform: none; animation-timing-function: ease-out; }
  60% { transform: translateY(-1.2px); animation-timing-function: ease-in; }
  70%, 100% { transform: none; }
}
@keyframes la-archive-arrow-up-box {
  0%, 36%, 46%, 66%, 80%, 100% { transform: none; }
  41% { transform: translateY(.4px); }
  71% { transform: translateY(.25px); }
}
@media (prefers-reduced-motion: reduce) { .la-archive-arrow-up .la-archive-arrow-up__lid, .la-archive-arrow-up .la-archive-arrow-up__arrow, .la-archive-arrow-up .la-archive-arrow-up__box { animation: none !important; } }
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
    </svg>
  )
}

export default ArchiveArrowUpIcon
