import { type SVGProps, useId } from 'react'

export interface DatabaseMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Knock-out blocks: the minus winds up and strikes the lower disk clean out of the stack, the upper one drops into
// its place with a thud, and the stack is built up again.
const css = `
.la-database-minus { overflow: visible; }
.la-database-minus__fx-lower, .la-database-minus__fx-upper { opacity: 0; }
.la-database-minus:hover .la-database-minus__stack, .la-database-minus.la-on .la-database-minus__stack { animation: la-database-minus-stack 1.2s both; }
.la-database-minus:hover .la-database-minus__level, .la-database-minus.la-on .la-database-minus__level { animation: la-database-minus-level 1.2s both; }
.la-database-minus:hover .la-database-minus__lid, .la-database-minus.la-on .la-database-minus__lid { animation: la-database-minus-lid 1.2s both; }
.la-database-minus:hover .la-database-minus__fx-upper, .la-database-minus.la-on .la-database-minus__fx-upper { animation: la-database-minus-upper 1.2s both; }
.la-database-minus:hover .la-database-minus__fx-lower, .la-database-minus.la-on .la-database-minus__fx-lower { animation: la-database-minus-lower 1.2s both; }
.la-database-minus:hover .la-database-minus__minus, .la-database-minus.la-on .la-database-minus__minus { animation: la-database-minus-minus 1.2s both; }
@keyframes la-database-minus-stack {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  9% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  44% { opacity: 1; transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-database-minus-level {
  0% { transform: none; animation-timing-function: steps(1, end); }
  44% { transform: translateY(7px); }
  64% { transform: translateY(7px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  94% { transform: none; }
  100% { transform: none; }
}
@keyframes la-database-minus-lid {
  0% { transform: none; animation-timing-function: steps(1, end); }
  44% { transform: translateY(7px); }
  64% { transform: translateY(7px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  94% { transform: none; }
  100% { transform: none; }
}
@keyframes la-database-minus-upper {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  9% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  31% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44% { opacity: 1; transform: translateY(7px); animation-timing-function: steps(1, end); }
  44.1% { opacity: 0; transform: translateY(7px); }
  100% { opacity: 0; transform: translateY(7px); }
}
@keyframes la-database-minus-lower {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  9% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  19% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34% { opacity: 1; transform: translateX(-16px); }
  39% { opacity: 0; transform: translateX(-19px); }
  100% { opacity: 0; transform: translateX(-19px); }
}
@keyframes la-database-minus-minus {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  13% { transform: translateX(1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20% { transform: translateX(-6px); }
  24% { transform: translateX(-6px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  40% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-database-minus .la-database-minus__stack, .la-database-minus .la-database-minus__level, .la-database-minus .la-database-minus__lid, .la-database-minus .la-database-minus__fx-upper, .la-database-minus .la-database-minus__fx-lower, .la-database-minus .la-database-minus__minus { animation: none !important; } }
`

export function DatabaseMinusIcon({ size = 24, animate, className, ...props }: DatabaseMinusIconProps) {
  const id = `la-database-minus-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-database-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-walls`}><rect className="la-database-minus__level" x="0" y="4" width="24" height="30" /></clipPath>
        <mask id={`${id}-away`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <path className="la-database-minus__minus" d="M22 19h-6" stroke="#000" strokeWidth={6} />
        </mask>
      </defs>
      <g className="la-database-minus__stack">
        <g clipPath={`url(#${id}-walls)`}>
          <path d="M21 15V5" />
          <path d="M3 12a9 3 0 0 0 18 0" />
          <path d="M3 5v14a9 3 0 0 0 10.318 2.968" />
        </g>
        <ellipse cx="12" cy="5" rx="9" ry="3" className="la-database-minus__lid" />
      </g>
      <g mask={`url(#${id}-away)`}>
        <path className="la-database-minus__fx-lower" fill="currentColor" d="M3 13.2a9 3 0 0 0 18 0V19a9 3 0 0 1-18 0z" />
        <path className="la-database-minus__fx-upper" d="M3 5v7a9 3 0 0 0 18 0V5a9 3 0 0 0-18 0a9 3 0 0 0 18 0" />
      </g>
      <path className="la-database-minus__minus" d="M22 19h-6" />
    </svg>
  )
}

export default DatabaseMinusIcon
