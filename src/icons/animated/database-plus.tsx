import { type SVGProps, useId } from 'react'

export interface DatabasePlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One more disk: the stack sinks to a single disk, then a new solid one drops on top with a thud as the plus is
// pressed in, and settles into the stack.
const css = `
.la-database-plus { overflow: visible; }
.la-database-plus__fx-new, .la-database-plus__fx-slug { opacity: 0; }
.la-database-plus:hover .la-database-plus__stack, .la-database-plus.la-on .la-database-plus__stack { animation: la-database-plus-stack 1.15s both; }
.la-database-plus:hover .la-database-plus__level, .la-database-plus.la-on .la-database-plus__level { animation: la-database-plus-level 1.15s both; }
.la-database-plus:hover .la-database-plus__lid, .la-database-plus.la-on .la-database-plus__lid { animation: la-database-plus-lid 1.15s both; }
.la-database-plus:hover .la-database-plus__fx-new, .la-database-plus.la-on .la-database-plus__fx-new { animation: la-database-plus-new 1.15s both; }
.la-database-plus:hover .la-database-plus__fx-slug, .la-database-plus.la-on .la-database-plus__fx-slug { animation: la-database-plus-slug 1.15s both; }
.la-database-plus:hover .la-database-plus__plus, .la-database-plus.la-on .la-database-plus__plus { animation: la-database-plus-plus 1.15s both; }
@keyframes la-database-plus-stack {
  0% { transform: none; animation-timing-function: steps(1, end); }
  44% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-database-plus-level {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  20% { transform: translateY(7px); animation-timing-function: steps(1, end); }
  44% { transform: none; }
  100% { transform: none; }
}
@keyframes la-database-plus-lid {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  20% { transform: translateY(7px); animation-timing-function: steps(1, end); }
  44% { transform: none; }
  100% { transform: none; }
}
@keyframes la-database-plus-new {
  0% { opacity: 0; transform: translateY(-17px); animation-timing-function: steps(1, end); }
  24% { opacity: 1; transform: translateY(-17px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  44.1% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-database-plus-slug {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  44% { opacity: 1; transform: none; }
  66% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { opacity: 1; transform: translateY(14px); animation-timing-function: steps(1, end); }
  90.1% { opacity: 0; transform: translateY(14px); }
  100% { opacity: 0; transform: translateY(14px); }
}
@keyframes la-database-plus-plus {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  24% { transform: translateY(-3px); }
  30% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-database-plus .la-database-plus__stack, .la-database-plus .la-database-plus__level, .la-database-plus .la-database-plus__lid, .la-database-plus .la-database-plus__fx-new, .la-database-plus .la-database-plus__fx-slug, .la-database-plus .la-database-plus__plus { animation: none !important; } }
`

export function DatabasePlusIcon({ size = 24, animate, className, ...props }: DatabasePlusIconProps) {
  const id = `la-database-plus-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-database-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-body`}><path d="M3 5a9 3 0 0 0 18 0V19a9 3 0 0 1-18 0z" /></clipPath>
        <clipPath id={`${id}-walls`}><rect className="la-database-plus__level" x="0" y="4" width="24" height="30" /></clipPath>
        <mask id={`${id}-away`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <path className="la-database-plus__plus" d="M19 16v6M16 19h6" stroke="#000" strokeWidth={6} />
        </mask>
      </defs>
      <g className="la-database-plus__stack">
        <g clipPath={`url(#${id}-walls)`}>
          <path d="M21 12.536V5" />
          <path d="M3 12a9 3 0 0 0 12.182 2.806" />
          <path d="M3 5v14a9 3 0 0 0 10.318 2.968" />
        </g>
        <g mask={`url(#${id}-away)`}>
          <ellipse cx="12" cy="5" rx="9" ry="3" className="la-database-plus__lid" />
        </g>
        <g mask={`url(#${id}-away)`}>
          <g clipPath={`url(#${id}-body)`}>
            <path className="la-database-plus__fx-slug" fill="currentColor" stroke="none" d="M3 5a9 3 0 0 0 18 0V12a9 3 0 0 1-18 0z" />
          </g>
        </g>
      </g>
      <g mask={`url(#${id}-away)`}>
        <path className="la-database-plus__fx-new" d="M3 5a9 3 0 0 1 18 0" />
        <path className="la-database-plus__fx-new" fill="currentColor" d="M3 5a9 3 0 0 0 18 0V12a9 3 0 0 1-18 0z" />
      </g>
      <g className="la-database-plus__plus">
        <path d="M19 16v6" />
        <path d="M22 19h-6" />
      </g>
    </svg>
  )
}

export default DatabasePlusIcon
