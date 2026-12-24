import { type SVGProps, useId } from 'react'

export interface SubscriptIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Typed, selected, set: the x2 is backspaced and a caret types it again, first the x, then a plain full-size 2 on the
// same line; the 2 is selected, white in a solid block, and the subscript button sends it below the line, small. The
// full-size 2 is the real one scaled up, its stroke thinned to match.
const css = `
.la-subscript .la-subscript__fx-caret { opacity: 0; }
.la-subscript .la-subscript__size { transform-box: view-box; transform-origin: 0 0; }
.la-subscript .la-subscript__fx-typed { opacity: 0; }
.la-subscript .la-subscript__fx-block { opacity: 0; }
.la-subscript:hover .la-subscript__x, .la-subscript.la-on .la-subscript__x { animation: la-subscript-x 1.2s step-end both; }
.la-subscript:hover .la-subscript__two, .la-subscript.la-on .la-subscript__two { animation: la-subscript-two 1.2s step-end both; }
.la-subscript:hover .la-subscript__fx-caret, .la-subscript.la-on .la-subscript__fx-caret { animation: la-subscript-caret 1.2s step-end both; }
.la-subscript:hover .la-subscript__size, .la-subscript.la-on .la-subscript__size { animation: la-subscript-size 1.2s both; }
.la-subscript:hover .la-subscript__fx-typed, .la-subscript.la-on .la-subscript__fx-typed { animation: la-subscript-typed 1.2s step-end both; }
.la-subscript:hover .la-subscript__fx-block, .la-subscript.la-on .la-subscript__fx-block { animation: la-subscript-block 1.2s step-end both; }
@keyframes la-subscript-x {
  0% { opacity: 1; }
  12.5% { opacity: 0; }
  29.17%, 100% { opacity: 1; }
}
@keyframes la-subscript-two {
  0% { opacity: 1; }
  5% { opacity: 0; }
  83.33%, 100% { opacity: 1; }
}
@keyframes la-subscript-caret {
  0% { opacity: 0; }
  5% { opacity: 1; transform: translateX(11px); }
  12.5% { opacity: 1; transform: none; }
  29.17% { opacity: 1; transform: translateX(11px); }
  39.17%, 100% { opacity: 0; }
}
@keyframes la-subscript-size {
  0% { transform: translate(-6.3px, -12.65px) scale(1.35); animation-timing-function: linear; }
  63.33% { transform: translate(-6.3px, -12.65px) scale(1.35); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  74.17%, 100% { transform: none; }
}
@keyframes la-subscript-typed {
  0% { opacity: 0; }
  39.17% { opacity: 1; }
  50.83%, 100% { opacity: 0; }
}
@keyframes la-subscript-block {
  0% { opacity: 0; }
  50.83% { opacity: 1; }
  83.33%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-subscript .la-subscript__x, .la-subscript .la-subscript__two, .la-subscript .la-subscript__fx-caret, .la-subscript .la-subscript__size, .la-subscript .la-subscript__fx-typed, .la-subscript .la-subscript__fx-block { animation: none !important; } }
`

export function SubscriptIcon({ size = 24, animate, className, ...props }: SubscriptIconProps) {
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
      className={`la-subscript${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-subscript-cut-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path stroke="#000" strokeWidth={1.5} d="M20 19h-4c0-1.5.44-2 1.5-2.5S20 15.33 20 14c0-.47-.17-.93-.48-1.29a2.11 2.11 0 0 0-2.62-.44c-.42.24-.74.62-.9 1.07" />
        </mask>
      </defs>
      <g className="la-subscript__x">
        <path d="m4 5 8 8" />
        <path d="m12 5-8 8" />
      </g>
      <path className="la-subscript__two" d="M20 19h-4c0-1.5.44-2 1.5-2.5S20 15.33 20 14c0-.47-.17-.93-.48-1.29a2.11 2.11 0 0 0-2.62-.44c-.42.24-.74.62-.9 1.07" />
      <path className="la-subscript__fx-caret" strokeLinecap="butt" d="M4 3v12" />
      <g className="la-subscript__size">
        <path className="la-subscript__fx-typed" strokeWidth={1.48} d="M20 19h-4c0-1.5.44-2 1.5-2.5S20 15.33 20 14c0-.47-.17-.93-.48-1.29a2.11 2.11 0 0 0-2.62-.44c-.42.24-.74.62-.9 1.07" />
        <rect className="la-subscript__fx-block" mask={`url(#la-subscript-cut-${uid})`} x="14.8" y="10.4" width="7.1" height="10.2" rx=".6" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default SubscriptIcon
