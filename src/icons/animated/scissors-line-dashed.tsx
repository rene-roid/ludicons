import type { SVGProps } from 'react'

export interface ScissorsLineDashedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cut here: the scissors snip three times along the dashed line, which is fed into the blades one dash per bite, each
// one swallowed as they shut.
const css = `
.la-scissors-line-dashed .la-scissors-line-dashed__fx-up, .la-scissors-line-dashed .la-scissors-line-dashed__fx-line { opacity: 0; }
.la-scissors-line-dashed .la-scissors-line-dashed__fx-ink { opacity: 0; }
.la-scissors-line-dashed:hover .la-scissors-line-dashed__fx-ink, .la-scissors-line-dashed.la-on .la-scissors-line-dashed__fx-ink { opacity: 1; }
.la-scissors-line-dashed :is(.la-scissors-line-dashed__blade-up, .la-scissors-line-dashed__blade-down, .la-scissors-line-dashed__hand-up, .la-scissors-line-dashed__hand-down) { transform-box: view-box; transform-origin: 8px 12px; }
.la-scissors-line-dashed:hover .la-scissors-line-dashed__blade-up, .la-scissors-line-dashed.la-on .la-scissors-line-dashed__blade-up { animation: la-scissors-line-dashed-blade-up 1.2s both; }
.la-scissors-line-dashed:hover .la-scissors-line-dashed__blade-down, .la-scissors-line-dashed.la-on .la-scissors-line-dashed__blade-down { animation: la-scissors-line-dashed-blade-down 1.2s both; }
.la-scissors-line-dashed:hover .la-scissors-line-dashed__hand-up, .la-scissors-line-dashed.la-on .la-scissors-line-dashed__hand-up { animation: la-scissors-line-dashed-hand-up 1.2s both; }
.la-scissors-line-dashed:hover .la-scissors-line-dashed__hand-down, .la-scissors-line-dashed.la-on .la-scissors-line-dashed__hand-down { animation: la-scissors-line-dashed-hand-down 1.2s both; }
.la-scissors-line-dashed:hover .la-scissors-line-dashed__whole, .la-scissors-line-dashed.la-on .la-scissors-line-dashed__whole { animation: la-scissors-line-dashed-whole 1.2s both; }
.la-scissors-line-dashed:hover .la-scissors-line-dashed__fx-up, .la-scissors-line-dashed.la-on .la-scissors-line-dashed__fx-up { animation: la-scissors-line-dashed-fx-up 1.2s both; }
.la-scissors-line-dashed:hover .la-scissors-line-dashed__dash, .la-scissors-line-dashed.la-on .la-scissors-line-dashed__dash { animation: la-scissors-line-dashed-dash 1.2s both; }
.la-scissors-line-dashed:hover .la-scissors-line-dashed__fx-line, .la-scissors-line-dashed.la-on .la-scissors-line-dashed__fx-line { animation: la-scissors-line-dashed-fx-line 1.2s both; }
@keyframes la-scissors-line-dashed-blade-up {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  7% { transform: rotate(-10deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16%, 19% { transform: rotate(41deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  32% { transform: rotate(-10deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41%, 44% { transform: rotate(41deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  57% { transform: rotate(-10deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66%, 70% { transform: rotate(41deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-scissors-line-dashed-blade-down {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  7% { transform: rotate(10deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16%, 19% { transform: rotate(-41deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  32% { transform: rotate(10deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41%, 44% { transform: rotate(-41deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  57% { transform: rotate(10deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66%, 70% { transform: rotate(-41deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-scissors-line-dashed-hand-up {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  7% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16%, 19% { transform: rotate(11deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  32% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41%, 44% { transform: rotate(11deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  57% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66%, 70% { transform: rotate(11deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-scissors-line-dashed-hand-down {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  7% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16%, 19% { transform: rotate(-11deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  32% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41%, 44% { transform: rotate(-11deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  57% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66%, 70% { transform: rotate(-11deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-scissors-line-dashed-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1% { opacity: 0; animation-timing-function: steps(1, end); }
  91%, 100% { opacity: 1; }
}
@keyframes la-scissors-line-dashed-fx-up {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1% { opacity: 1; animation-timing-function: steps(1, end); }
  91%, 100% { opacity: 0; }
}
@keyframes la-scissors-line-dashed-dash {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1% { opacity: 0; animation-timing-function: steps(1, end); }
  91%, 100% { opacity: 1; }
}
@keyframes la-scissors-line-dashed-fx-line {
  0% { opacity: 0; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  1% { opacity: 1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  16% { opacity: 1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  34%, 41% { opacity: 1; stroke-dashoffset: -6; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  59%, 66% { opacity: 1; stroke-dashoffset: -12; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  88%, 90% { opacity: 1; stroke-dashoffset: -18; animation-timing-function: steps(1, end); }
  91%, 100% { opacity: 0; stroke-dashoffset: -18; }
}
@media (prefers-reduced-motion: reduce) { .la-scissors-line-dashed .la-scissors-line-dashed__blade-up, .la-scissors-line-dashed .la-scissors-line-dashed__blade-down, .la-scissors-line-dashed .la-scissors-line-dashed__hand-up, .la-scissors-line-dashed .la-scissors-line-dashed__hand-down, .la-scissors-line-dashed .la-scissors-line-dashed__whole, .la-scissors-line-dashed .la-scissors-line-dashed__fx-up, .la-scissors-line-dashed .la-scissors-line-dashed__dash, .la-scissors-line-dashed .la-scissors-line-dashed__fx-line { animation: none !important; } }
`

export function ScissorsLineDashedIcon({ size = 24, animate, className, ...props }: ScissorsLineDashedIconProps) {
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
      className={`la-scissors-line-dashed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-scissors-line-dashed__hand-down">
        <path d="M5.42 9.42 8 12" />
        <circle cx="4" cy="8" r="2" />
      </g>
      <path className="la-scissors-line-dashed__blade-down" d="M10.8 14.8 14 18" />
      <circle className="la-scissors-line-dashed__hand-up" cx="4" cy="16" r="2" />
      <path className="la-scissors-line-dashed__whole" d="m14 6-8.58 8.58" />
      {/* the long blade, split at the screw so the blades can close further than the handles */}
      <g className="la-scissors-line-dashed__fx-up">
        <path className="la-scissors-line-dashed__blade-up la-scissors-line-dashed__fx-ink" d="m14 6-6 6" />
        <path className="la-scissors-line-dashed__hand-up la-scissors-line-dashed__fx-ink" d="m8 12-2.58 2.58" />
      </g>
      <g className="la-scissors-line-dashed__dash">
        <path d="M16 12h-2" />
        <path d="M22 12h-2" />
      </g>
      <path className="la-scissors-line-dashed__fx-line" strokeDasharray="2 4" d="M22 12h-8" />
    </svg>
  )
}

export default ScissorsLineDashedIcon
