import type { SVGProps } from 'react'

export interface BeefOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No meat: the slash pulls back and the cuts in the steak heal (__fx patches on the same curves); the steak is
// peeled up to be slapped onto the grill, but the slash slices back down as it comes down and pins it, cut
// again: no sizzle, no steam, just one dead thud.
const css = `
.la-beef-off .la-beef-off__thud { transform-box: view-box; transform-origin: 12px 23px; }
.la-beef-off .la-beef-off__lift { transform-box: view-box; transform-origin: 20px 20px; }
.la-beef-off .la-beef-off__fx-patch-side, .la-beef-off .la-beef-off__fx-patch-face, .la-beef-off .la-beef-off__fx-patch-bone, .la-beef-off .la-beef-off__fx-patch-top { opacity: 0; }
.la-beef-off:hover .la-beef-off__thud, .la-beef-off.la-on .la-beef-off__thud { animation: la-beef-off-thud 1.1s both; }
.la-beef-off:hover .la-beef-off__lift, .la-beef-off.la-on .la-beef-off__lift { animation: la-beef-off-lift 1.1s both; }
.la-beef-off:hover .la-beef-off__slash, .la-beef-off.la-on .la-beef-off__slash { animation: la-beef-off-slash 1.1s both; }
.la-beef-off:hover .la-beef-off__fx-patch-side, .la-beef-off.la-on .la-beef-off__fx-patch-side { animation: la-beef-off-patch-side 1.1s steps(1, end) both; }
.la-beef-off:hover .la-beef-off__fx-patch-face, .la-beef-off.la-on .la-beef-off__fx-patch-face { animation: la-beef-off-patch-face 1.1s steps(1, end) both; }
.la-beef-off:hover .la-beef-off__fx-patch-bone, .la-beef-off.la-on .la-beef-off__fx-patch-bone { animation: la-beef-off-patch-bone 1.1s steps(1, end) both; }
.la-beef-off:hover .la-beef-off__fx-patch-top, .la-beef-off.la-on .la-beef-off__fx-patch-top { animation: la-beef-off-patch-top 1.1s steps(1, end) both; }
@keyframes la-beef-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  11%, 43% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  49%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-beef-off-patch-side {
  0% { opacity: 0; }
  4.8% { opacity: 1; }
  49%, 100% { opacity: 0; }
}
@keyframes la-beef-off-patch-face {
  0% { opacity: 0; }
  6.2% { opacity: 1; }
  49%, 100% { opacity: 0; }
}
@keyframes la-beef-off-patch-bone {
  0% { opacity: 0; }
  8.1% { opacity: 1; }
  49%, 100% { opacity: 0; }
}
@keyframes la-beef-off-patch-top {
  0% { opacity: 0; }
  9.3% { opacity: 1; }
  49%, 100% { opacity: 0; }
}
@keyframes la-beef-off-lift {
  0%, 13% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  38% { transform: rotate(11deg) scale(.94); animation-timing-function: cubic-bezier(.7, 0, 1, .5); }
  49%, 100% { transform: none; }
}
@keyframes la-beef-off-thud {
  0%, 49% { transform: none; animation-timing-function: ease-out; }
  54% { transform: scale(1.02, .94); animation-timing-function: ease-in-out; }
  63% { transform: scale(.99, 1.02); animation-timing-function: ease-in-out; }
  72%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-beef-off .la-beef-off__thud, .la-beef-off .la-beef-off__lift, .la-beef-off .la-beef-off__slash, .la-beef-off .la-beef-off__fx-patch-side, .la-beef-off .la-beef-off__fx-patch-face, .la-beef-off .la-beef-off__fx-patch-bone, .la-beef-off .la-beef-off__fx-patch-top { animation: none !important; } }
`

export function BeefOffIcon({ size = 24, animate, className, ...props }: BeefOffIconProps) {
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
      className={`la-beef-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-beef-off__thud">
        <g className="la-beef-off__lift">
          <path d="M11.771 6.109a2.5 2.5 0 0 1 3.12 3.12" />
          <path d="M17.852 12.185a6.5 6.5 0 0 0-9.035-9.04" />
          <path d="M18.013 18.013C15.029 20.349 10.831 22 7 22a3 3 0 0 1-2.68-1.66L2.4 16.5" />
          <path d="m18.5 6 2.19 4.5a6.48 6.48 0 0 1-.139 4.393" />
          <path d="M6.355 6.37a7 7 0 0 0-.075.23c-1.1 3.13-.78 3.9-3.18 6.08A3 3 0 0 0 5 18c3.356 0 6.993-1.267 9.85-3.151" />
          <path className="la-beef-off__fx-patch-side" d="M20.551 14.893A6.48 6.48 0 0 1 18.013 18.013" />
          <path className="la-beef-off__fx-patch-face" d="M14.85 14.849C15.398 14.485 15.917 14.1 16.4 13.7A6.5 6.5 0 0 0 17.852 12.185" />
          <path className="la-beef-off__fx-patch-bone" d="M14.891 9.229A2.5 2.5 0 1 1 11.771 6.109" />
          <path className="la-beef-off__fx-patch-top" d="M8.817 3.145A6.5 6.5 0 0 0 6.355 6.37" />
        </g>
        <path className="la-beef-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default BeefOffIcon
