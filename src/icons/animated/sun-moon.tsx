import { type SVGProps, useId } from 'react'

export interface SunMoonIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Total eclipse: the moon fills in dark and slides up across the sun until it covers it completely, craters and all, and the
// corona flares out all round behind it; then it slides off again and the sun comes back out.
const css = `
.la-sun-moon .la-sun-moon__fx-dark, .la-sun-moon .la-sun-moon__fx-moon, .la-sun-moon .la-sun-moon__fx-shade, .la-sun-moon .la-sun-moon__fx-craters, .la-sun-moon .la-sun-moon__fx-ray-a, .la-sun-moon .la-sun-moon__fx-ray-b, .la-sun-moon .la-sun-moon__fx-ray-c, .la-sun-moon .la-sun-moon__fx-ray-d { opacity: 0; }
.la-sun-moon:hover .la-sun-moon__moon-line, .la-sun-moon.la-on .la-sun-moon__moon-line { animation: la-sun-moon-moon-line 1.2s both; }
.la-sun-moon:hover .la-sun-moon__fx-dark, .la-sun-moon.la-on .la-sun-moon__fx-dark { animation: la-sun-moon-dark 1.2s both; }
.la-sun-moon:hover .la-sun-moon__fx-moon, .la-sun-moon.la-on .la-sun-moon__fx-moon { animation: la-sun-moon-moon 1.2s both; }
.la-sun-moon:hover .la-sun-moon__fx-shade, .la-sun-moon.la-on .la-sun-moon__fx-shade { animation: la-sun-moon-shade 1.2s both; }
.la-sun-moon:hover .la-sun-moon__bite, .la-sun-moon.la-on .la-sun-moon__bite { animation: la-sun-moon-bite 1.2s both; }
.la-sun-moon:hover .la-sun-moon__fx-craters, .la-sun-moon.la-on .la-sun-moon__fx-craters { animation: la-sun-moon-craters 1.2s both; }
.la-sun-moon:hover .la-sun-moon__rays, .la-sun-moon.la-on .la-sun-moon__rays { animation: la-sun-moon-rays 1.2s both; }
.la-sun-moon:hover .la-sun-moon__fx-ray-a, .la-sun-moon.la-on .la-sun-moon__fx-ray-a { animation: la-sun-moon-ray-a 1.2s both; }
.la-sun-moon:hover .la-sun-moon__fx-ray-b, .la-sun-moon.la-on .la-sun-moon__fx-ray-b { animation: la-sun-moon-ray-b 1.2s both; }
.la-sun-moon:hover .la-sun-moon__fx-ray-c, .la-sun-moon.la-on .la-sun-moon__fx-ray-c { animation: la-sun-moon-ray-c 1.2s both; }
.la-sun-moon:hover .la-sun-moon__fx-ray-d, .la-sun-moon.la-on .la-sun-moon__fx-ray-d { animation: la-sun-moon-ray-d 1.2s both; }
@keyframes la-sun-moon-moon-line {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  5.8% { opacity: 0; animation-timing-function: steps(1, end); }
  92.5% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-sun-moon-dark {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.3% { opacity: 1; animation-timing-function: steps(1, end); }
  5.8% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-sun-moon-moon {
  0% { opacity: 0; cx: 9px; cy: 15px; r: 7px; animation-timing-function: steps(1, end); }
  5.8% { opacity: 1; cx: 9px; cy: 15px; r: 7px; animation-timing-function: steps(1, end); }
  7.5% { opacity: 1; cx: 9px; cy: 15px; r: 7px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  33.3% { opacity: 1; cx: 12px; cy: 12px; r: 5.3px; animation-timing-function: steps(1, end); }
  66.7% { opacity: 1; cx: 12px; cy: 12px; r: 5.3px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  90.8% { opacity: 1; cx: 9px; cy: 15px; r: 7px; animation-timing-function: steps(1, end); }
  92.5% { opacity: 0; cx: 9px; cy: 15px; r: 7px; }
  100% { opacity: 0; cx: 9px; cy: 15px; r: 7px; }
}
@keyframes la-sun-moon-shade {
  0% { opacity: 0;cx: 9px; cy: 15px; r: 6.5px; animation-timing-function: steps(1, end); }
  7.5% { opacity: 1;cx: 9px; cy: 15px; r: 6.5px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  33.3% { opacity: 1;cx: 12px; cy: 12px; r: 6.4px; animation-timing-function: steps(1, end); }
  66.7% { opacity: 1;cx: 12px; cy: 12px; r: 6.4px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  90.8% { opacity: 1;cx: 9px; cy: 15px; r: 6.5px; animation-timing-function: steps(1, end); }
  91.7% { opacity: 0;cx: 9px; cy: 15px; r: 6.5px; }
  100% { opacity: 0;cx: 9px; cy: 15px; r: 6.5px; }
}
@keyframes la-sun-moon-bite {
  0% { cx: 12px; cy: 12px; r: 3px; animation-timing-function: steps(1, end); }
  7.5% { cx: 12px; cy: 12px; r: 3px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  33.3% { cx: 20px; cy: 4px; r: 4.5px; animation-timing-function: steps(1, end); }
  66.7% { cx: 20px; cy: 4px; r: 4.5px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  90.8% { cx: 12px; cy: 12px; r: 3px; }
  100% { cx: 12px; cy: 12px; r: 3px; }
}
@keyframes la-sun-moon-craters {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  30% { opacity: 1; animation-timing-function: steps(1, end); }
  70% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-sun-moon-rays {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.7% { opacity: 0; animation-timing-function: steps(1, end); }
  99.2% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-sun-moon-ray-a {
  0% { opacity: 0; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; animation-timing-function: steps(1, end); }
  1.7% { opacity: 1; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; animation-timing-function: steps(1, end); }
  25.8% { opacity: 1; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.3% { opacity: 1; stroke-dasharray: 1.69 60; stroke-dashoffset: -1.01; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  44.2% { opacity: 1; stroke-dasharray: 2.7 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  55% { opacity: 1; stroke-dasharray: 1.69 60; stroke-dashoffset: -1.01; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  66.7% { opacity: 1; stroke-dasharray: 2.3 60; stroke-dashoffset: -0.4; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  74% { opacity: 1; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; animation-timing-function: steps(1, end); }
  99.2% { opacity: 0; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; }
  100% { opacity: 0; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; }
}
@keyframes la-sun-moon-ray-b {
  0% { opacity: 0; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; animation-timing-function: steps(1, end); }
  1.7% { opacity: 1; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; animation-timing-function: steps(1, end); }
  25.8% { opacity: 1; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.3% { opacity: 1; stroke-dasharray: 2.7 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  44.2% { opacity: 1; stroke-dasharray: 1.69 60; stroke-dashoffset: -1.01; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  55% { opacity: 1; stroke-dasharray: 2.7 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  66.7% { opacity: 1; stroke-dasharray: 2.3 60; stroke-dashoffset: -0.4; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  74% { opacity: 1; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; animation-timing-function: steps(1, end); }
  99.2% { opacity: 0; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; }
  100% { opacity: 0; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; }
}
@keyframes la-sun-moon-ray-c {
  0% { opacity: 0; stroke-dasharray: 0.1 60; stroke-dashoffset: -2.6; animation-timing-function: steps(1, end); }
  25.8% { opacity: 1; stroke-dasharray: 0.1 60; stroke-dashoffset: -2.6; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.3% { opacity: 1; stroke-dasharray: 1.69 60; stroke-dashoffset: -1.01; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  44.2% { opacity: 1; stroke-dasharray: 2.7 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  55% { opacity: 1; stroke-dasharray: 1.69 60; stroke-dashoffset: -1.01; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  66.7% { opacity: 1; stroke-dasharray: 2.3 60; stroke-dashoffset: -0.4; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74% { opacity: 1; stroke-dasharray: 0.1 60; stroke-dashoffset: -2.6; animation-timing-function: steps(1, end); }
  74.2% { opacity: 0; stroke-dasharray: 0.1 60; stroke-dashoffset: -2.6; }
  100% { opacity: 0; stroke-dasharray: 0.1 60; stroke-dashoffset: -2.6; }
}
@keyframes la-sun-moon-ray-d {
  0% { opacity: 0; stroke-dasharray: 0.1 60; stroke-dashoffset: -2.6; animation-timing-function: steps(1, end); }
  25.8% { opacity: 1; stroke-dasharray: 0.1 60; stroke-dashoffset: -2.6; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.3% { opacity: 1; stroke-dasharray: 2.7 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  44.2% { opacity: 1; stroke-dasharray: 1.69 60; stroke-dashoffset: -1.01; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  55% { opacity: 1; stroke-dasharray: 2.7 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  66.7% { opacity: 1; stroke-dasharray: 2.3 60; stroke-dashoffset: -0.4; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74% { opacity: 1; stroke-dasharray: 0.1 60; stroke-dashoffset: -2.6; animation-timing-function: steps(1, end); }
  74.2% { opacity: 0; stroke-dasharray: 0.1 60; stroke-dashoffset: -2.6; }
  100% { opacity: 0; stroke-dasharray: 0.1 60; stroke-dashoffset: -2.6; }
}
@media (prefers-reduced-motion: reduce) { .la-sun-moon .la-sun-moon__moon-line, .la-sun-moon .la-sun-moon__fx-dark, .la-sun-moon .la-sun-moon__fx-moon, .la-sun-moon .la-sun-moon__fx-shade, .la-sun-moon .la-sun-moon__bite, .la-sun-moon .la-sun-moon__fx-craters, .la-sun-moon .la-sun-moon__rays, .la-sun-moon .la-sun-moon__fx-ray-a, .la-sun-moon .la-sun-moon__fx-ray-b, .la-sun-moon .la-sun-moon__fx-ray-c, .la-sun-moon .la-sun-moon__fx-ray-d { animation: none !important; } }
`

export function SunMoonIcon({ size = 24, animate, className, ...props }: SunMoonIconProps) {
  const id = `la-sun-moon-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-sun-moon${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-phase`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" stroke="none">
          <rect width="24" height="24" fill="#fff" />
          <circle className="la-sun-moon__bite" cx="12" cy="12" r="3" fill="#000" />
          <path className="la-sun-moon__fx-craters" d="M10 10.3h.01" stroke="#000" strokeWidth={2.6} strokeLinecap="round" />
          <path className="la-sun-moon__fx-craters" d="M13.6 13.7h.01" stroke="#000" strokeWidth={3.2} strokeLinecap="round" />
          <path className="la-sun-moon__fx-craters" d="M14.2 9.4h.01" stroke="#000" strokeWidth={1.6} strokeLinecap="round" />
        </mask>
        <mask id={`${id}-behind`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" stroke="none">
          <rect width="24" height="24" fill="#fff" />
          <circle className="la-sun-moon__fx-shade" cx="9" cy="15" r="8" fill="#000" />
          <circle className="la-sun-moon__bite" cx="12" cy="12" r="3" fill="#fff" />
        </mask>
      </defs>
      <g className="la-sun-moon__rays">
        <path d="M12 2v2" />
        <path d="m19 5-1.256 1.256" />
        <path d="M20 12h2" />
      </g>
      <path className="la-sun-moon__moon-line" d="M14.837 16.385a6 6 0 1 1-7.223-7.222c.624-.147.97.66.715 1.248a4 4 0 0 0 5.26 5.259c.589-.255 1.396.09 1.248.715" />
      <path className="la-sun-moon__fx-dark" fill="currentColor" d="M14.837 16.385a6 6 0 1 1-7.223-7.222c.624-.147.97.66.715 1.248a4 4 0 0 0 5.26 5.259c.589-.255 1.396.09 1.248.715" />
      <g mask={`url(#${id}-behind)`}>
        <path d="M16 12a4 4 0 0 0-4-4" />
      </g>
      <g mask={`url(#${id}-phase)`}>
        <circle className="la-sun-moon__fx-moon" cx="9" cy="15" r="7" fill="currentColor" stroke="none" />
      </g>
      <path className="la-sun-moon__fx-ray-a" pathLength={5} d="M12 1v5" />
      <g transform="rotate(45 12 12)"><path className="la-sun-moon__fx-ray-b" pathLength={5} d="M12 1v5" /></g>
      <g transform="rotate(90 12 12)"><path className="la-sun-moon__fx-ray-a" pathLength={5} d="M12 1v5" /></g>
      <g transform="rotate(135 12 12)"><path className="la-sun-moon__fx-ray-d" pathLength={5} d="M12 1v5" /></g>
      <g transform="rotate(180 12 12)"><path className="la-sun-moon__fx-ray-c" pathLength={5} d="M12 1v5" /></g>
      <g transform="rotate(225 12 12)"><path className="la-sun-moon__fx-ray-d" pathLength={5} d="M12 1v5" /></g>
      <g transform="rotate(270 12 12)"><path className="la-sun-moon__fx-ray-c" pathLength={5} d="M12 1v5" /></g>
      <g transform="rotate(315 12 12)"><path className="la-sun-moon__fx-ray-d" pathLength={5} d="M12 1v5" /></g>
    </svg>
  )
}

export default SunMoonIcon
