import type { SVGProps } from 'react'

export interface CitrusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Squeezed: the rind is pressed in towards the cut face and juice squirts out of it, a spray of three fat drops
// and then, on a second squeeze, two more.
const css = `
.la-citrus .la-citrus__wedge { transform-box: view-box; transform-origin: 14px 10px; }
.la-citrus .la-citrus__fx-drop-1 { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-citrus .la-citrus__fx-drop-2 { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-citrus .la-citrus__fx-drop-3 { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-citrus .la-citrus__fx-drop-4 { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-citrus .la-citrus__fx-drop-5 { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-citrus:hover .la-citrus__wedge, .la-citrus.la-on .la-citrus__wedge { animation: la-citrus-squeeze 1.1s both; }
.la-citrus:hover .la-citrus__fx-drop-1, .la-citrus.la-on .la-citrus__fx-drop-1 { animation: la-citrus-drop-1 1.1s both; }
.la-citrus:hover .la-citrus__fx-drop-2, .la-citrus.la-on .la-citrus__fx-drop-2 { animation: la-citrus-drop-2 1.1s both; }
.la-citrus:hover .la-citrus__fx-drop-3, .la-citrus.la-on .la-citrus__fx-drop-3 { animation: la-citrus-drop-3 1.1s both; }
.la-citrus:hover .la-citrus__fx-drop-4, .la-citrus.la-on .la-citrus__fx-drop-4 { animation: la-citrus-drop-4 1.1s both; }
.la-citrus:hover .la-citrus__fx-drop-5, .la-citrus.la-on .la-citrus__fx-drop-5 { animation: la-citrus-drop-5 1.1s both; }
@keyframes la-citrus-squeeze {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  14% { transform: matrix(0.92, 0.08, 0.08, 0.92, 0, 0); animation-timing-function: linear; }
  26% { transform: matrix(0.92, 0.08, 0.08, 0.92, 0, 0); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  42% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  54% { transform: matrix(0.92, 0.08, 0.08, 0.92, 0, 0); animation-timing-function: linear; }
  66% { transform: matrix(0.92, 0.08, 0.08, 0.92, 0, 0); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  88% { transform: none; }
  100% { transform: none; }
}
@keyframes la-citrus-drop-1 {
  0% { opacity: 0; transform: translate(12px, 6px) rotate(-56.31deg) scale(0.4); animation-timing-function: steps(1, end); }
  10% { opacity: 1; transform: translate(12px, 6px) rotate(-56.31deg) scale(0.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27% { opacity: 1; transform: translate(13.6px, 3.6px) rotate(-56.31deg) scale(1); animation-timing-function: linear; }
  33% { opacity: 1; transform: translate(13.766px, 3.35px) rotate(-56.31deg) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43% { opacity: 1; transform: translate(14.099px, 2.851px) rotate(-56.31deg) scale(0.2); animation-timing-function: steps(1, end); }
  43.1% { opacity: 0; transform: translate(13.6px, 3.6px) rotate(-56.31deg) scale(0.2); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(13.6px, 3.6px) rotate(-56.31deg) scale(0.2); }
}
@keyframes la-citrus-drop-2 {
  0% { opacity: 0; transform: translate(15px, 8.6px) rotate(-43.603deg) scale(0.4); animation-timing-function: steps(1, end); }
  12% { opacity: 1; transform: translate(15px, 8.6px) rotate(-43.603deg) scale(0.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29% { opacity: 1; transform: translate(19.2px, 4.6px) rotate(-43.603deg) scale(1); animation-timing-function: linear; }
  35% { opacity: 1; transform: translate(19.417px, 4.393px) rotate(-43.603deg) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45% { opacity: 1; transform: translate(19.852px, 3.979px) rotate(-43.603deg) scale(0.2); animation-timing-function: steps(1, end); }
  45.1% { opacity: 0; transform: translate(19.2px, 4.6px) rotate(-43.603deg) scale(0.2); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(19.2px, 4.6px) rotate(-43.603deg) scale(0.2); }
}
@keyframes la-citrus-drop-3 {
  0% { opacity: 0; transform: translate(17.6px, 11.6px) rotate(-19.654deg) scale(0.4); animation-timing-function: steps(1, end); }
  10% { opacity: 1; transform: translate(17.6px, 11.6px) rotate(-19.654deg) scale(0.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27% { opacity: 1; transform: translate(20.4px, 10.6px) rotate(-19.654deg) scale(1); animation-timing-function: linear; }
  33% { opacity: 1; transform: translate(20.683px, 10.499px) rotate(-19.654deg) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43% { opacity: 1; transform: translate(21.248px, 10.297px) rotate(-19.654deg) scale(0.2); animation-timing-function: steps(1, end); }
  43.1% { opacity: 0; transform: translate(20.4px, 10.6px) rotate(-19.654deg) scale(0.2); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(20.4px, 10.6px) rotate(-19.654deg) scale(0.2); }
}
@keyframes la-citrus-drop-4 {
  0% { opacity: 0; transform: translate(12.6px, 6.2px) rotate(-38.29deg) scale(0.4); animation-timing-function: steps(1, end); }
  51% { opacity: 1; transform: translate(12.6px, 6.2px) rotate(-38.29deg) scale(0.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68% { opacity: 1; transform: translate(16.4px, 3.2px) rotate(-38.29deg) scale(1); animation-timing-function: linear; }
  74% { opacity: 1; transform: translate(16.635px, 3.014px) rotate(-38.29deg) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84% { opacity: 1; transform: translate(17.106px, 2.642px) rotate(-38.29deg) scale(0.2); animation-timing-function: steps(1, end); }
  84.1% { opacity: 0; transform: translate(16.4px, 3.2px) rotate(-38.29deg) scale(0.2); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(16.4px, 3.2px) rotate(-38.29deg) scale(0.2); }
}
@keyframes la-citrus-drop-5 {
  0% { opacity: 0; transform: translate(16.6px, 10.2px) rotate(-29.745deg) scale(0.4); animation-timing-function: steps(1, end); }
  51% { opacity: 1; transform: translate(16.6px, 10.2px) rotate(-29.745deg) scale(0.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68% { opacity: 1; transform: translate(20.8px, 7.8px) rotate(-29.745deg) scale(1); animation-timing-function: linear; }
  74% { opacity: 1; transform: translate(21.06px, 7.651px) rotate(-29.745deg) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84% { opacity: 1; transform: translate(21.581px, 7.353px) rotate(-29.745deg) scale(0.2); animation-timing-function: steps(1, end); }
  84.1% { opacity: 0; transform: translate(20.8px, 7.8px) rotate(-29.745deg) scale(0.2); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(20.8px, 7.8px) rotate(-29.745deg) scale(0.2); }
}
@media (prefers-reduced-motion: reduce) { .la-citrus .la-citrus__wedge, .la-citrus .la-citrus__fx-drop-1, .la-citrus .la-citrus__fx-drop-2, .la-citrus .la-citrus__fx-drop-3, .la-citrus .la-citrus__fx-drop-4, .la-citrus .la-citrus__fx-drop-5 { animation: none !important; } }
`

export function CitrusIcon({ size = 24, animate, className, ...props }: CitrusIconProps) {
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
      className={`la-citrus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-citrus__wedge">
        <path d="M21.66 17.67a1.08 1.08 0 0 1-.04 1.6A12 12 0 0 1 4.73 2.38a1.1 1.1 0 0 1 1.61-.04z" />
        <path d="M19.65 15.66A8 8 0 0 1 8.35 4.34" />
        <path d="m14 10-5.5 5.5" />
        <path d="M14 17.85V10H6.15" />
      </g>
      {/* drops of juice, tail first */}
      <path className="la-citrus__fx-drop-1" d="M-2.5 0C-1.2-.9-.6-1.7.5-1.7a1.7 1.7 0 0 1 0 3.4C-.6 1.7-1.2.9-2.5 0z" fill="currentColor" stroke="none" />
      <path className="la-citrus__fx-drop-2" d="M-2.5 0C-1.2-.9-.6-1.7.5-1.7a1.7 1.7 0 0 1 0 3.4C-.6 1.7-1.2.9-2.5 0z" fill="currentColor" stroke="none" />
      <path className="la-citrus__fx-drop-3" d="M-2.5 0C-1.2-.9-.6-1.7.5-1.7a1.7 1.7 0 0 1 0 3.4C-.6 1.7-1.2.9-2.5 0z" fill="currentColor" stroke="none" />
      <path className="la-citrus__fx-drop-4" d="M-2.5 0C-1.2-.9-.6-1.7.5-1.7a1.7 1.7 0 0 1 0 3.4C-.6 1.7-1.2.9-2.5 0z" fill="currentColor" stroke="none" />
      <path className="la-citrus__fx-drop-5" d="M-2.5 0C-1.2-.9-.6-1.7.5-1.7a1.7 1.7 0 0 1 0 3.4C-.6 1.7-1.2.9-2.5 0z" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default CitrusIcon
