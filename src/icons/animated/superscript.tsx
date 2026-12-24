import { type SVGProps, useId } from 'react'

export interface SuperscriptIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Typed, selected, set: the x2 is backspaced and a caret types it again, first the x, then a plain full-size 2 on the
// same line; the 2 is selected, white in a solid block, and the superscript button sends it up above the line, small.
// The full-size 2 is the real one scaled up, its stroke thinned to match.
const css = `
.la-superscript .la-superscript__fx-caret { opacity: 0; }
.la-superscript .la-superscript__size { transform-box: view-box; transform-origin: 0 0; }
.la-superscript .la-superscript__fx-typed { opacity: 0; }
.la-superscript .la-superscript__fx-block { opacity: 0; }
.la-superscript:hover .la-superscript__x, .la-superscript.la-on .la-superscript__x { animation: la-superscript-x 1.2s step-end both; }
.la-superscript:hover .la-superscript__two, .la-superscript.la-on .la-superscript__two { animation: la-superscript-two 1.2s step-end both; }
.la-superscript:hover .la-superscript__fx-caret, .la-superscript.la-on .la-superscript__fx-caret { animation: la-superscript-caret 1.2s step-end both; }
.la-superscript:hover .la-superscript__size, .la-superscript.la-on .la-superscript__size { animation: la-superscript-size 1.2s both; }
.la-superscript:hover .la-superscript__fx-typed, .la-superscript.la-on .la-superscript__fx-typed { animation: la-superscript-typed 1.2s step-end both; }
.la-superscript:hover .la-superscript__fx-block, .la-superscript.la-on .la-superscript__fx-block { animation: la-superscript-block 1.2s step-end both; }
@keyframes la-superscript-x {
  0% { opacity: 1; }
  12.5% { opacity: 0; }
  29.17%, 100% { opacity: 1; }
}
@keyframes la-superscript-two {
  0% { opacity: 1; }
  5% { opacity: 0; }
  83.33%, 100% { opacity: 1; }
}
@keyframes la-superscript-caret {
  0% { opacity: 0; }
  5% { opacity: 1; transform: translateX(11px); }
  12.5% { opacity: 1; transform: none; }
  29.17% { opacity: 1; transform: translateX(11px); }
  39.17%, 100% { opacity: 0; }
}
@keyframes la-superscript-size {
  0% { transform: translate(-6.3px, 2.8px) scale(1.35); animation-timing-function: linear; }
  63.33% { transform: translate(-6.3px, 2.8px) scale(1.35); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  74.17%, 100% { transform: none; }
}
@keyframes la-superscript-typed {
  0% { opacity: 0; }
  39.17% { opacity: 1; }
  50.83%, 100% { opacity: 0; }
}
@keyframes la-superscript-block {
  0% { opacity: 0; }
  50.83% { opacity: 1; }
  83.33%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-superscript .la-superscript__x, .la-superscript .la-superscript__two, .la-superscript .la-superscript__fx-caret, .la-superscript .la-superscript__size, .la-superscript .la-superscript__fx-typed, .la-superscript .la-superscript__fx-block { animation: none !important; } }
`

export function SuperscriptIcon({ size = 24, animate, className, ...props }: SuperscriptIconProps) {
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
      className={`la-superscript${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-superscript-cut-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path stroke="#000" strokeWidth={1.5} d="M20 12h-4c0-1.5.442-2 1.5-2.5S20 8.334 20 7.002c0-.472-.17-.93-.484-1.29a2.105 2.105 0 0 0-2.617-.436c-.42.239-.738.614-.899 1.06" />
        </mask>
      </defs>
      <g className="la-superscript__x">
        <path d="m4 19 8-8" />
        <path d="m12 19-8-8" />
      </g>
      <path className="la-superscript__two" d="M20 12h-4c0-1.5.442-2 1.5-2.5S20 8.334 20 7.002c0-.472-.17-.93-.484-1.29a2.105 2.105 0 0 0-2.617-.436c-.42.239-.738.614-.899 1.06" />
      <path className="la-superscript__fx-caret" strokeLinecap="butt" d="M4 9v12" />
      <g className="la-superscript__size">
        <path className="la-superscript__fx-typed" strokeWidth={1.48} d="M20 12h-4c0-1.5.442-2 1.5-2.5S20 8.334 20 7.002c0-.472-.17-.93-.484-1.29a2.105 2.105 0 0 0-2.617-.436c-.42.239-.738.614-.899 1.06" />
        <rect className="la-superscript__fx-block" mask={`url(#la-superscript-cut-${uid})`} x="14.8" y="3.4" width="7.1" height="10.2" rx=".6" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default SuperscriptIcon
