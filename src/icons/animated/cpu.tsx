import type { SVGProps } from 'react'

export interface CpuIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Computing: every other pin fires in turn as data goes in and out, and with each tick the core counts on in binary,
// 01, 10, 11; then it has the answer and lights up solid.
const css = `
.la-cpu .la-cpu__fx-01, .la-cpu .la-cpu__fx-10, .la-cpu .la-cpu__fx-11, .la-cpu .la-cpu__fx-answer { opacity: 0; }
.la-cpu .la-cpu__fx-answer { transform-box: fill-box; transform-origin: center; }
.la-cpu:hover .la-cpu__pins-a, .la-cpu.la-on .la-cpu__pins-a { animation: la-cpu-run-pins-a 1.2s both; }
.la-cpu:hover .la-cpu__pins-b, .la-cpu.la-on .la-cpu__pins-b { animation: la-cpu-run-pins-b 1.2s both; }
.la-cpu:hover .la-cpu__core, .la-cpu.la-on .la-cpu__core { animation: la-cpu-run-core 1.2s both; }
.la-cpu:hover .la-cpu__fx-01, .la-cpu.la-on .la-cpu__fx-01 { animation: la-cpu-01 1.2s both; }
.la-cpu:hover .la-cpu__fx-10, .la-cpu.la-on .la-cpu__fx-10 { animation: la-cpu-10 1.2s both; }
.la-cpu:hover .la-cpu__fx-11, .la-cpu.la-on .la-cpu__fx-11 { animation: la-cpu-11 1.2s both; }
.la-cpu:hover .la-cpu__fx-answer, .la-cpu.la-on .la-cpu__fx-answer { animation: la-cpu-answer 1.2s both; }
@keyframes la-cpu-run-pins-a {
  0% { opacity:1; animation-timing-function: steps(1, end); }
  6% { opacity:0; animation-timing-function: steps(1, end); }
  22% { opacity:1; animation-timing-function: steps(1, end); }
  38% { opacity:0; animation-timing-function: steps(1, end); }
  54%, 100% { opacity:1; animation-timing-function: steps(1, end); }
}
@keyframes la-cpu-run-pins-b {
  0% { opacity:1; animation-timing-function: steps(1, end); }
  22% { opacity:0; animation-timing-function: steps(1, end); }
  38% { opacity:1; animation-timing-function: steps(1, end); }
  54% { opacity:0; animation-timing-function: steps(1, end); }
  70%, 100% { opacity:1; animation-timing-function: steps(1, end); }
}
@keyframes la-cpu-run-core {
  0% { opacity:1; animation-timing-function: steps(1, end); }
  6% { opacity:0; animation-timing-function: steps(1, end); }
  86%, 100% { opacity:1; }
}
@keyframes la-cpu-01 {
  0% { opacity:0; animation-timing-function: steps(1, end); }
  6% { opacity:1; animation-timing-function: steps(1, end); }
  22%, 100% { opacity:0; }
}
@keyframes la-cpu-10 {
  0% { opacity:0; animation-timing-function: steps(1, end); }
  22% { opacity:1; animation-timing-function: steps(1, end); }
  38%, 100% { opacity:0; }
}
@keyframes la-cpu-11 {
  0% { opacity:0; animation-timing-function: steps(1, end); }
  38% { opacity:1; animation-timing-function: steps(1, end); }
  54%, 100% { opacity:0; }
}
@keyframes la-cpu-answer {
  0% { opacity:0; transform:scale(.7); animation-timing-function: steps(1, end); }
  54% { opacity:1; transform:scale(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62%, 74% { opacity:1; transform:scale(1.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.9% { opacity:1; transform:none; animation-timing-function: steps(1, end); }
  86% { opacity:0; transform:none; animation-timing-function: steps(1, end); }
  100% { opacity:0; transform:none; }
}
@media (prefers-reduced-motion: reduce) { .la-cpu .la-cpu__pins-a, .la-cpu .la-cpu__pins-b, .la-cpu .la-cpu__core, .la-cpu .la-cpu__fx-01, .la-cpu .la-cpu__fx-10, .la-cpu .la-cpu__fx-11, .la-cpu .la-cpu__fx-answer { animation: none !important; } }
`

export function CpuIcon({ size = 24, animate, className, ...props }: CpuIconProps) {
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
      className={`la-cpu${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-cpu__pins-a">
        <path d="M12 20v2" />
        <path d="M2 7h2" />
        <path d="M17 2v2" />
        <path d="M20 12h2" />
        <path d="M2 17h2" />
        <path d="M7 2v2" />
      </g>
      <g className="la-cpu__pins-b">
        <path d="M12 2v2" />
        <path d="M17 20v2" />
        <path d="M2 12h2" />
        <path d="M20 7h2" />
        <path d="M7 20v2" />
        <path d="M20 17h2" />
      </g>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <rect className="la-cpu__core" x="8" y="8" width="8" height="8" rx="1" />
      {/* the count, and the core lit up with the answer */}
      <path className="la-cpu__fx-01" d="M10 8.5a1.5 1.5 0 0 1 1.5 1.5v4a1.5 1.5 0 0 1-3 0v-4A1.5 1.5 0 0 1 10 8.5zM13.7 9.8 15 8.5v7" />
      <path className="la-cpu__fx-10" d="M7.9 9.8 9.2 8.5v7M14 8.5a1.5 1.5 0 0 1 1.5 1.5v4a1.5 1.5 0 0 1-3 0v-4A1.5 1.5 0 0 1 14 8.5z" />
      <path className="la-cpu__fx-11" d="M8 9.8 9.3 8.5v7M13.2 9.8 14.5 8.5v7" />
      <rect className="la-cpu__fx-answer" fill="currentColor" x="8" y="8" width="8" height="8" rx="1" />
    </svg>
  )
}

export default CpuIcon
