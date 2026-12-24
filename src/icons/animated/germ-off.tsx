import { type SVGProps, useId } from 'react'

export interface GermOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Germ-free: the slash pulls out and the germ is whole and alive, its hairs wagging and its nucleus dividing; the
// nucleus closes up again, the slash is drawn through it and it lies still. The gap beside the slash is cut by a mask
// that runs with it.
const css = `
.la-germ-off .la-germ-off__fx-germ, .la-germ-off .la-germ-off__fx-twin { opacity: 0; }
.la-germ-off .la-germ-off__fx-germ-1 { transform-box: view-box; transform-origin: 11.925px 3.848px; }
.la-germ-off .la-germ-off__fx-germ-2 { transform-box: view-box; transform-origin: 15px 18.528px; }
.la-germ-off .la-germ-off__fx-germ-3 { transform-box: view-box; transform-origin: 18px 3.804px; }
.la-germ-off .la-germ-off__fx-germ-4 { transform-box: view-box; transform-origin: 4.746px 17.627px; }
.la-germ-off .la-germ-off__fx-germ-5 { transform-box: view-box; transform-origin: 19.526px 13.87px; }
.la-germ-off .la-germ-off__fx-germ-6 { transform-box: view-box; transform-origin: 20.196px 6px; }
.la-germ-off .la-germ-off__fx-germ-7 { transform-box: view-box; transform-origin: 5px 12px; }
.la-germ-off .la-germ-off__fx-germ-8 { transform-box: view-box; transform-origin: 9px 20px; }
.la-germ-off:hover .la-germ-off__cut, .la-germ-off.la-on .la-germ-off__cut { animation: la-germ-off-cut 1.1s both; }
.la-germ-off:hover .la-germ-off__fx-germ, .la-germ-off.la-on .la-germ-off__fx-germ { animation: la-germ-off-germ 1.1s both; }
.la-germ-off:hover .la-germ-off__slash, .la-germ-off.la-on .la-germ-off__slash { animation: la-germ-off-slash 1.1s both; }
.la-germ-off:hover .la-germ-off__fx-germ-1, .la-germ-off.la-on .la-germ-off__fx-germ-1, .la-germ-off:hover .la-germ-off__fx-germ-3, .la-germ-off.la-on .la-germ-off__fx-germ-3, .la-germ-off:hover .la-germ-off__fx-germ-5, .la-germ-off.la-on .la-germ-off__fx-germ-5, .la-germ-off:hover .la-germ-off__fx-germ-7, .la-germ-off.la-on .la-germ-off__fx-germ-7 { animation: la-germ-off-germ-1 1.1s both; }
.la-germ-off:hover .la-germ-off__fx-germ-2, .la-germ-off.la-on .la-germ-off__fx-germ-2, .la-germ-off:hover .la-germ-off__fx-germ-4, .la-germ-off.la-on .la-germ-off__fx-germ-4, .la-germ-off:hover .la-germ-off__fx-germ-6, .la-germ-off.la-on .la-germ-off__fx-germ-6, .la-germ-off:hover .la-germ-off__fx-germ-8, .la-germ-off.la-on .la-germ-off__fx-germ-8 { animation: la-germ-off-germ-2 1.1s both; }
.la-germ-off:hover .la-germ-off__fx-twin, .la-germ-off.la-on .la-germ-off__fx-twin { animation: la-germ-off-twin 1.1s both; }
@keyframes la-germ-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  5.45% { opacity: 0; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 1; }
}
@keyframes la-germ-off-germ {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; animation-timing-function: steps(1, end); }
  96.36%, 100% { opacity: 0; }
}
@keyframes la-germ-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.36% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  16.45% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  73.64% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  92.73%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-germ-off-germ-1 {
  0%, 5.45% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  18.5% { transform: rotate(20deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37.14% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  55.77% { transform: rotate(16deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-germ-off-germ-2 {
  0%, 5.45% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  18.5% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37.14% { transform: rotate(20deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  55.77% { transform: rotate(-16deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-germ-off-twin {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  15.45% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  38.18%, 50% { opacity: 1; transform: translate(-5.6px, 2.6px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  74.55% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  74.73%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-germ-off .la-germ-off__cut, .la-germ-off .la-germ-off__fx-germ, .la-germ-off .la-germ-off__slash, .la-germ-off .la-germ-off__fx-germ-1, .la-germ-off .la-germ-off__fx-germ-3, .la-germ-off .la-germ-off__fx-germ-5, .la-germ-off .la-germ-off__fx-germ-7, .la-germ-off .la-germ-off__fx-germ-2, .la-germ-off .la-germ-off__fx-germ-4, .la-germ-off .la-germ-off__fx-germ-6, .la-germ-off .la-germ-off__fx-germ-8, .la-germ-off .la-germ-off__fx-twin { animation: none !important; } }
`

export function GermOffIcon({ size = 24, animate, className, ...props }: GermOffIconProps) {
  const id = `la-germ-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-germ-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-gap`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-germ-off__slash" pathLength={1} stroke="#000" strokeWidth={5} d="m3.77 .23 20 20" />
        </mask>
      </defs>
      <g className="la-germ-off__cut">
        <path d="m11 2 .925 1.848" />
        <path d="M13 15h.01" />
        <path d="M13.424 7.768a2 2 0 1 1 2.808 2.808" />
        <path d="m16 21-1-2.472" />
        <path d="M16.988 16.988A12 12 0 0 1 9 20a5 5 0 0 1-2.759-9.171 8.8 8.8 0 0 0 2.307-2.28" />
        <path d="m19 2-1 1.804" />
        <path d="m2 19 2.746-1.373" />
        <path d="m22 16-2.474-2.13a12 12 0 0 0 1.376-3.786 6 6 0 0 0-10.313-5.151" />
        <path d="m22 5-1.804 1" />
        <path d="m3 10 2 2" />
        <path d="M9 16h.01" />
        <path d="M9 20v2" />
      </g>
      <g mask={`url(#${id}-gap)`}>
        <g className="la-germ-off__fx-germ">
          <path className="la-germ-off__fx-germ-1" d="m11 2 .925 1.848" />
          <path className="la-germ-off__fx-germ-2" d="m16 21-1-2.472" />
          <path className="la-germ-off__fx-germ-3" d="m19 2-1 1.804" />
          <path className="la-germ-off__fx-germ-4" d="m2 19 2.746-1.373" />
          <path className="la-germ-off__fx-germ-5" d="m22 16-2.474-2.13" />
          <path className="la-germ-off__fx-germ-6" d="m22 5-1.804 1" />
          <path className="la-germ-off__fx-germ-7" d="m3 10 2 2" />
          <path className="la-germ-off__fx-germ-8" d="M9 20v2" />
          <path className="la-germ-off__fx-germ-cell" d="M13 15h.01M9 16h.01M9.33 7.035c-.51 1.478-1.786 2.93-3.09 3.794A5 5 0 0 0 9 20a12.1 12.1 0 0 0 11.902-9.916A6 6 0 0 0 9.33 7.035" />
          <circle className="la-germ-off__fx-germ-cell" cx="15" cy="9" r="2" />
          <circle className="la-germ-off__fx-twin" cx="15" cy="9" r="2" />
        </g>
      </g>
      <path className="la-germ-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default GermOffIcon
