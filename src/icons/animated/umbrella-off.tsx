import { type SVGProps, useId } from 'react'

export interface UmbrellaOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Not today: the slash is pulled out and the umbrella, whole again, folds down tight against its shaft; it is
// snapped open, and just as its ribs run down the canopy the slash strikes through it and breaks it. The
// folding is shared with umbrella.
const css = `
.la-umbrella-off .la-umbrella-off__fx-whole, .la-umbrella-off .la-umbrella-off__fx-rib, .la-umbrella-off .la-umbrella-off__fx-half, .la-umbrella-off .la-umbrella-off__fx-near, .la-umbrella-off .la-umbrella-off__fx-shut { opacity: 0; }
.la-umbrella-off:hover .la-umbrella-off__real, .la-umbrella-off.la-on .la-umbrella-off__real { animation: la-umbrella-off-real 0.92s both; }
.la-umbrella-off:hover .la-umbrella-off__fx-whole, .la-umbrella-off.la-on .la-umbrella-off__fx-whole { animation: la-umbrella-off-whole 0.92s both; }
.la-umbrella-off:hover .la-umbrella-off__fx-half, .la-umbrella-off.la-on .la-umbrella-off__fx-half { animation: la-umbrella-off-half 0.92s both; }
.la-umbrella-off:hover .la-umbrella-off__fx-near, .la-umbrella-off.la-on .la-umbrella-off__fx-near { animation: la-umbrella-off-near 0.92s both; }
.la-umbrella-off:hover .la-umbrella-off__fx-shut, .la-umbrella-off.la-on .la-umbrella-off__fx-shut { animation: la-umbrella-off-shut 0.92s both; }
.la-umbrella-off:hover .la-umbrella-off__fx-rib, .la-umbrella-off.la-on .la-umbrella-off__fx-rib { animation: la-umbrella-off-rib 0.92s both; }
.la-umbrella-off:hover .la-umbrella-off__slash, .la-umbrella-off.la-on .la-umbrella-off__slash { animation: la-umbrella-off-slash 0.92s both; }
.la-umbrella-off:hover .la-umbrella-off__all, .la-umbrella-off.la-on .la-umbrella-off__all { animation: la-umbrella-off-knock 0.92s both; }
@keyframes la-umbrella-off-real {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  11.96% { opacity: 0; animation-timing-function: steps(1, end); }
  69.57%, 100% { opacity: 1; animation-timing-function: steps(1, end); }
}
@keyframes la-umbrella-off-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11.96% { opacity: 1; animation-timing-function: steps(1, end); }
  17.93% { opacity: 0; animation-timing-function: steps(1, end); }
  44.02% { opacity: 1; animation-timing-function: steps(1, end); }
  69.57%, 100% { opacity: 0; animation-timing-function: steps(1, end); }
}
@keyframes la-umbrella-off-half {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17.93% { opacity: 1; animation-timing-function: steps(1, end); }
  22.28% { opacity: 0; animation-timing-function: steps(1, end); }
  40.22% { opacity: 1; animation-timing-function: steps(1, end); }
  44.02%, 100% { opacity: 0; animation-timing-function: steps(1, end); }
}
@keyframes la-umbrella-off-near {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  22.28% { opacity: 1; animation-timing-function: steps(1, end); }
  26.63% { opacity: 0; animation-timing-function: steps(1, end); }
  36.41% { opacity: 1; animation-timing-function: steps(1, end); }
  40.22%, 100% { opacity: 0; animation-timing-function: steps(1, end); }
}
@keyframes la-umbrella-off-shut {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  26.63% { opacity: 1; animation-timing-function: steps(1, end); }
  36.41%, 100% { opacity: 0; animation-timing-function: steps(1, end); }
}
@keyframes la-umbrella-off-rib {
  0% { opacity: 0; stroke-dasharray: 0.1 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  44.02% { opacity: 1; stroke-dasharray: 0.1 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60.87% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  66.3%, 100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-umbrella-off-slash {
  0% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.13% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 1; animation-timing-function: steps(1, end); }
  14.24% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 0; animation-timing-function: steps(1, end); }
  58.7% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.95; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  70.65%, 100% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-umbrella-off-knock {
  0% { transform: none; animation-timing-function: steps(1, end); }
  69.57% { transform: translate(0.8px, 0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.48%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-umbrella-off .la-umbrella-off__real, .la-umbrella-off .la-umbrella-off__fx-whole, .la-umbrella-off .la-umbrella-off__fx-half, .la-umbrella-off .la-umbrella-off__fx-near, .la-umbrella-off .la-umbrella-off__fx-shut, .la-umbrella-off .la-umbrella-off__fx-rib, .la-umbrella-off .la-umbrella-off__slash, .la-umbrella-off .la-umbrella-off__all { animation: none !important; } }
`

export function UmbrellaOffIcon({ size = 24, animate, className, ...props }: UmbrellaOffIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const cutId = `la-umbrella-off-cut-${uid}`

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
      className={`la-umbrella-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={cutId}>
          <path d="M0 0h24v24H0z" fill="#fff" stroke="none" />
          <path className="la-umbrella-off__slash" pathLength={1} stroke="#000" strokeWidth={5} d="m2 2 20 20" />
        </mask>
      </defs>
      <g className="la-umbrella-off__all">
        <path d="M12 13v7a2 2 0 0 0 4 0" />
        <path d="M12 2v2" />
        <g className="la-umbrella-off__real">
          <path d="M18.656 13h2.336a1 1 0 0 0 .97-1.274 10.284 10.284 0 0 0-12.07-7.51" />
          <path d="M5.961 5.957a10.28 10.28 0 0 0-3.922 5.769A1 1 0 0 0 3 13h10" />
        </g>
        <g mask={`url(#${cutId})`}>
          <path className="la-umbrella-off__fx-whole" d="M20.992 13a1 1 0 0 0 .97-1.274 10.284 10.284 0 0 0-19.923 0A1 1 0 0 0 3 13z" />
          <path className="la-umbrella-off__fx-rib" pathLength={1} d="M10.2 6.6C9 8.3 8.4 10.3 8.3 12.6" />
          <path className="la-umbrella-off__fx-rib" pathLength={1} d="M13.8 6.6C15 8.3 15.6 10.3 15.7 12.6" />
        </g>
        <path className="la-umbrella-off__fx-half" d="M17.75 14.04C18.31 14.04 18.72 13.42 18.54 12.8C17.71 8.71 15.06 5.2 12 4C8.95 5.2 6.29 8.71 5.46 12.8C5.28 13.42 5.69 14.04 6.25 14.04Z" />
        <path className="la-umbrella-off__fx-near" d="M14.68 15.03C15.14 15.03 15.48 14.42 15.28 13.81C14.79 10.16 13.5 6.34 12 4C10.5 6.34 9.21 10.16 8.72 13.81C8.52 14.42 8.86 15.03 9.32 15.03Z" />
        <path className="la-umbrella-off__fx-shut" fill="currentColor" d="M12.9 15.6C13.3 15.6 13.6 15 13.4 14.4C13.1 11 12.6 7 12 4C11.4 7 10.9 11 10.6 14.4C10.4 15 10.7 15.6 11.1 15.6Z" />
        <path className="la-umbrella-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default UmbrellaOffIcon
