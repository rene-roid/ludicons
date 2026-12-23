import type { SVGProps } from 'react'

export interface CartonOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No milk today: the slash pulls back, the cuts in the carton heal and the cow's patches start to splash onto it; the
// slash strikes back down, cutting the box again and knocking every patch off it at once.
const css = `
.la-carton-off__fx-spot-1, .la-carton-off__fx-spot-2, .la-carton-off__fx-spot-3 { opacity: 0; transform-box: view-box; }
.la-carton-off__fx-spot-1 { transform-origin: 5px 14px; }
.la-carton-off__fx-spot-2 { transform-origin: 19px 17px; }
.la-carton-off__fx-spot-3 { transform-origin: 10px 22px; }
.la-carton-off__fx-patch-top, .la-carton-off__fx-patch-mid, .la-carton-off__fx-patch-side { opacity: 0; }
.la-carton-off:hover .la-carton-off__thud, .la-carton-off.la-on .la-carton-off__thud { animation: la-carton-off-thud 1.2s both; }
.la-carton-off:hover .la-carton-off__slash, .la-carton-off.la-on .la-carton-off__slash { animation: la-carton-off-slash 1.2s both; }
.la-carton-off:hover .la-carton-off__fx-patch-top, .la-carton-off.la-on .la-carton-off__fx-patch-top { animation: la-carton-off-patch-top 1.2s steps(1, end) both; }
.la-carton-off:hover .la-carton-off__fx-patch-mid, .la-carton-off.la-on .la-carton-off__fx-patch-mid { animation: la-carton-off-patch-mid 1.2s steps(1, end) both; }
.la-carton-off:hover .la-carton-off__fx-patch-side, .la-carton-off.la-on .la-carton-off__fx-patch-side { animation: la-carton-off-patch-side 1.2s steps(1, end) both; }
.la-carton-off:hover .la-carton-off__fx-spot-1, .la-carton-off.la-on .la-carton-off__fx-spot-1 { animation: la-carton-off-spot-1 1.2s both; }
.la-carton-off:hover .la-carton-off__fx-spot-2, .la-carton-off.la-on .la-carton-off__fx-spot-2 { animation: la-carton-off-spot-2 1.2s both; }
.la-carton-off:hover .la-carton-off__fx-spot-3, .la-carton-off.la-on .la-carton-off__fx-spot-3 { animation: la-carton-off-spot-3 1.2s both; }
@keyframes la-carton-off-slash {
0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
11%, 62% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
70%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-carton-off-patch-side {
0% { opacity: 0; }
6% { opacity: 1; }
69%, 100% { opacity: 0; }
}
@keyframes la-carton-off-patch-mid {
0% { opacity: 0; }
8.5% { opacity: 1; }
69%, 100% { opacity: 0; }
}
@keyframes la-carton-off-patch-top {
0% { opacity: 0; }
10.5% { opacity: 1; }
69%, 100% { opacity: 0; }
}
@keyframes la-carton-off-thud {
0%, 69% { transform: none; animation-timing-function: step-end; }
69.1%, 75% { transform: translateY(.9px); animation-timing-function: ease-out; }
88%, 100% { transform: none; }
}
@keyframes la-carton-off-spot-1 {
0%, 12.9% { opacity: 0; transform: scale(.3); }
13% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
22%, 68.9% { opacity: 1; transform: none; }
69%, 100% { opacity: 0; transform: none; }
}
@keyframes la-carton-off-spot-2 {
0%, 24.9% { opacity: 0; transform: scale(.3); }
25% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
34%, 68.9% { opacity: 1; transform: none; }
69%, 100% { opacity: 0; transform: none; }
}
@keyframes la-carton-off-spot-3 {
0%, 36.9% { opacity: 0; transform: scale(.3); }
37% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
46%, 68.9% { opacity: 1; transform: none; }
69%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-carton-off .la-carton-off__thud, .la-carton-off .la-carton-off__slash, .la-carton-off .la-carton-off__fx-patch-top, .la-carton-off .la-carton-off__fx-patch-mid, .la-carton-off .la-carton-off__fx-patch-side, .la-carton-off .la-carton-off__fx-spot-1, .la-carton-off .la-carton-off__fx-spot-2, .la-carton-off .la-carton-off__fx-spot-3 { animation: none !important; } }
`

export function CartonOffIcon({ size = 24, animate, className, ...props }: CartonOffIconProps) {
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
      className={`la-carton-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-carton-off__thud">
        <path d="M10 10H5v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-1" />
        <path d="M13 22v-9" />
        <path d="M13.902 8.245 16 6h-4.343" />
        <path d="M19 13.343V10a2 2 0 0 0-.539-1.367L16 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-.857.486" />
        <path d="M7.034 7.034 5.539 8.633A2 2 0 0 0 5 10" />
        <path className="la-carton-off__fx-patch-top" d="M8.143 2.486A1 1 0 0 0 8 3v3L7.034 7.034M8 6h3.657" />
        <path className="la-carton-off__fx-patch-mid" d="M13 13v-3a2 2 0 0 1 .539-1.367L13.902 8.245M10 10h3" />
        <path className="la-carton-off__fx-patch-side" d="M19 13.343V19" />
        <path className="la-carton-off__fx-spot-1" d="M5 11.6c2.2-1 4.8-.2 4.7 2S7.6 16.9 5 16.2z" fill="currentColor" stroke="none" />
        <path className="la-carton-off__fx-spot-2" d="M19 14.6c-2-.9-4 .1-3.8 2.2s2 2.7 3.8 2.1z" fill="currentColor" stroke="none" />
        <path className="la-carton-off__fx-spot-3" d="M7.2 22c-.4-2.4 1-3.6 2.8-3.4s3 1.2 3 3.4z" fill="currentColor" stroke="none" />
        <path className="la-carton-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default CartonOffIcon
