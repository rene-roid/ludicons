import type { SVGProps } from 'react'

export interface CannabisIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A hand of cards: the leaf turns solid and shuts all its fingers up behind the middle one, stands there as a
// single blade, then fans them out again on both sides in one sweep, each finger stopping in its own place, and
// lightens to its outline.
const css = `
.la-cannabis .la-cannabis__fx-top { opacity: 0; transform-box: view-box; transform-origin: 12px 16px; }
.la-cannabis .la-cannabis__fx-r1 { opacity: 0; transform-box: view-box; transform-origin: 12px 16px; }
.la-cannabis .la-cannabis__fx-r2 { opacity: 0; transform-box: view-box; transform-origin: 12px 16px; }
.la-cannabis .la-cannabis__fx-r3 { opacity: 0; transform-box: view-box; transform-origin: 12px 16px; }
.la-cannabis .la-cannabis__fx-l1 { opacity: 0; transform-box: view-box; transform-origin: 12px 16px; }
.la-cannabis .la-cannabis__fx-l2 { opacity: 0; transform-box: view-box; transform-origin: 12px 16px; }
.la-cannabis .la-cannabis__fx-l3 { opacity: 0; transform-box: view-box; transform-origin: 12px 16px; }
.la-cannabis .la-cannabis__fx-full { opacity: 0; }
.la-cannabis:hover .la-cannabis__leaf, .la-cannabis.la-on .la-cannabis__leaf { animation: la-cannabis-leaf 1.2s both; }
.la-cannabis:hover .la-cannabis__fx-top, .la-cannabis.la-on .la-cannabis__fx-top { animation: la-cannabis-fx-top 1.2s both; }
.la-cannabis:hover .la-cannabis__fx-r1, .la-cannabis.la-on .la-cannabis__fx-r1 { animation: la-cannabis-fx-r1 1.2s both; }
.la-cannabis:hover .la-cannabis__fx-r2, .la-cannabis.la-on .la-cannabis__fx-r2 { animation: la-cannabis-fx-r2 1.2s both; }
.la-cannabis:hover .la-cannabis__fx-r3, .la-cannabis.la-on .la-cannabis__fx-r3 { animation: la-cannabis-fx-r3 1.2s both; }
.la-cannabis:hover .la-cannabis__fx-l1, .la-cannabis.la-on .la-cannabis__fx-l1 { animation: la-cannabis-fx-l1 1.2s both; }
.la-cannabis:hover .la-cannabis__fx-l2, .la-cannabis.la-on .la-cannabis__fx-l2 { animation: la-cannabis-fx-l2 1.2s both; }
.la-cannabis:hover .la-cannabis__fx-l3, .la-cannabis.la-on .la-cannabis__fx-l3 { animation: la-cannabis-fx-l3 1.2s both; }
.la-cannabis:hover .la-cannabis__fx-full, .la-cannabis.la-on .la-cannabis__fx-full { animation: la-cannabis-fx-full 1.2s both; }
@keyframes la-cannabis-leaf {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3.33% { opacity: 0; animation-timing-function: steps(1, end); }
  71.67% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-cannabis-fx-top {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3.33% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  71.67% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-cannabis-fx-r1 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23.33% { opacity: 1; transform: rotate(-42deg); animation-timing-function: steps(1, end); }
  33.33% { opacity: 1; transform: rotate(-42deg); animation-timing-function: cubic-bezier(.3, .3, .5, 1); }
  44.1% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  71.67% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-cannabis-fx-r2 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23.33% { opacity: 1; transform: rotate(-84deg); animation-timing-function: steps(1, end); }
  33.33% { opacity: 1; transform: rotate(-84deg); animation-timing-function: cubic-bezier(.3, .3, .5, 1); }
  54.87% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  71.67% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-cannabis-fx-r3 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23.33% { opacity: 1; transform: rotate(-130deg); animation-timing-function: steps(1, end); }
  33.33% { opacity: 1; transform: rotate(-130deg); animation-timing-function: cubic-bezier(.3, .3, .5, 1); }
  66.67% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  71.67% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-cannabis-fx-l1 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23.33% { opacity: 1; transform: rotate(42deg); animation-timing-function: steps(1, end); }
  33.33% { opacity: 1; transform: rotate(42deg); animation-timing-function: cubic-bezier(.3, .3, .5, 1); }
  44.1% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  71.67% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-cannabis-fx-l2 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23.33% { opacity: 1; transform: rotate(84deg); animation-timing-function: steps(1, end); }
  33.33% { opacity: 1; transform: rotate(84deg); animation-timing-function: cubic-bezier(.3, .3, .5, 1); }
  54.87% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  71.67% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-cannabis-fx-l3 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23.33% { opacity: 1; transform: rotate(130deg); animation-timing-function: steps(1, end); }
  33.33% { opacity: 1; transform: rotate(130deg); animation-timing-function: cubic-bezier(.3, .3, .5, 1); }
  66.67% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  71.67% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-cannabis-fx-full {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  71.67% { opacity: 1; animation-timing-function: steps(1, end); }
  80% { opacity: 1; animation-timing-function: ease-out; }
  96.67% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-cannabis .la-cannabis__leaf, .la-cannabis .la-cannabis__fx-top, .la-cannabis .la-cannabis__fx-r1, .la-cannabis .la-cannabis__fx-r2, .la-cannabis .la-cannabis__fx-r3, .la-cannabis .la-cannabis__fx-l1, .la-cannabis .la-cannabis__fx-l2, .la-cannabis .la-cannabis__fx-l3, .la-cannabis .la-cannabis__fx-full { animation: none !important; } }
`

export function CannabisIcon({ size = 24, animate, className, ...props }: CannabisIconProps) {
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
      className={`la-cannabis${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12 22v-4" />
      <path className="la-cannabis__leaf" d="M7 12c-1.5 0-4.5 1.5-5 3 3.5 1.5 6 1 6 1-1.5 1.5-2 3.5-2 5 2.5 0 4.5-1.5 6-3 1.5 1.5 3.5 3 6 3 0-1.5-.5-3.5-2-5 0 0 2.5.5 6-1-.5-1.5-3.5-3-5-3 1.5-1 4-4 4-6-2.5 0-5.5 1.5-7 3 0-2.5-.5-5-2-7-1.5 2-2 4.5-2 7-1.5-1.5-4.5-3-7-3 0 2 2.5 5 4 6" />
      <path className="la-cannabis__fx-top" fill="currentColor" d="M12 16 10 9c0-2.5.5-5 2-7 1.5 2 2 4.5 2 7z" />
      <path className="la-cannabis__fx-r1" fill="currentColor" d="M12 16l2-7c1.5-1.5 4.5-3 7-3 0 2-2.5 5-4 6z" />
      <path className="la-cannabis__fx-r2" fill="currentColor" d="M12 16l5-4c1.5 0 4.5 1.5 5 3-3.5 1.5-6 1-6 1z" />
      <path className="la-cannabis__fx-r3" fill="currentColor" d="M12 16h4c1.5 1.5 2 3.5 2 5-2.5 0-4.5-1.5-6-3z" />
      <path className="la-cannabis__fx-l1" fill="currentColor" d="M12 16l-2-7C8.5 7.5 5.5 6 3 6c0 2 2.5 5 4 6z" />
      <path className="la-cannabis__fx-l2" fill="currentColor" d="M12 16l-5-4c-1.5 0-4.5 1.5-5 3 3.5 1.5 6 1 6 1z" />
      <path className="la-cannabis__fx-l3" fill="currentColor" d="M12 16H8c-1.5 1.5-2 3.5-2 5 2.5 0 4.5-1.5 6-3z" />
      <path className="la-cannabis__fx-full" fill="currentColor" stroke="none" d="M7 12c-1.5 0-4.5 1.5-5 3 3.5 1.5 6 1 6 1-1.5 1.5-2 3.5-2 5 2.5 0 4.5-1.5 6-3 1.5 1.5 3.5 3 6 3 0-1.5-.5-3.5-2-5 0 0 2.5.5 6-1-.5-1.5-3.5-3-5-3 1.5-1 4-4 4-6-2.5 0-5.5 1.5-7 3 0-2.5-.5-5-2-7-1.5 2-2 4.5-2 7-1.5-1.5-4.5-3-7-3 0 2 2.5 5 4 6z" />
    </svg>
  )
}

export default CannabisIcon
