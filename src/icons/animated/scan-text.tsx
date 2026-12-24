import { type SVGProps, useId } from 'react'

export interface ScanTextIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Can you read this? The brackets spread and the three lines are nothing but a scrawl; the laser runs down the
// page, and behind it, line after line, the handwriting turns into clean, straight print; the brackets snap in:
// read.
const css = `
.la-scan-text .la-scan-text__frame { transform-box: view-box; transform-origin: 12px 12px; }
.la-scan-text .la-scan-text__fx-laser { opacity: 0; }
.la-scan-text:hover .la-scan-text__frame, .la-scan-text.la-on .la-scan-text__frame { animation: la-scan-text-frame 1.25s both; }
.la-scan-text:hover .la-scan-text__one, .la-scan-text.la-on .la-scan-text__one { animation: la-scan-text-one 1.25s both; }
.la-scan-text:hover .la-scan-text__two, .la-scan-text.la-on .la-scan-text__two { animation: la-scan-text-two 1.25s both; }
.la-scan-text:hover .la-scan-text__three, .la-scan-text.la-on .la-scan-text__three { animation: la-scan-text-three 1.25s both; }
.la-scan-text:hover .la-scan-text__fx-laser, .la-scan-text.la-on .la-scan-text__fx-laser { animation: la-scan-text-show-laser 1.25s both; }
@keyframes la-scan-text-frame {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12% { transform: scale(1.1); animation-timing-function: linear; }
  68.8% { transform: scale(1.1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.6% { transform: scale(0.94); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  87.2%, 100% { transform: none; }
}
@keyframes la-scan-text-one {
  0% { d: path("M7 8c0.96 0 1.71 0 2.67 0c0.96 0 1.71 0 2.67 0c0.96 0 1.71 0 2.67 0"); animation-timing-function: linear; }
  4.8% { d: path("M7 8c0.96 0 1.71 0 2.67 0c0.96 0 1.71 0 2.67 0c0.96 0 1.71 0 2.67 0"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.2% { d: path("M7 8c0.96 -1.7 1.71 -1.7 2.67 0c0.96 1.7 1.71 1.7 2.67 0c0.96 -1.7 1.71 -1.7 2.67 0"); animation-timing-function: linear; }
  41.2% { d: path("M7 8c0.96 -1.7 1.71 -1.7 2.67 0c0.96 1.7 1.71 1.7 2.67 0c0.96 -1.7 1.71 -1.7 2.67 0"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.4%, 100% { d: path("M7 8c0.96 0 1.71 0 2.67 0c0.96 0 1.71 0 2.67 0c0.96 0 1.71 0 2.67 0"); }
}
@keyframes la-scan-text-two {
  0% { d: path("M7 12c0.9 0 1.6 0 2.5 0c0.9 0 1.6 0 2.5 0c0.9 0 1.6 0 2.5 0c0.9 0 1.6 0 2.5 0"); animation-timing-function: linear; }
  8% { d: path("M7 12c0.9 0 1.6 0 2.5 0c0.9 0 1.6 0 2.5 0c0.9 0 1.6 0 2.5 0c0.9 0 1.6 0 2.5 0"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.4% { d: path("M7 12c0.9 -1.7 1.6 -1.7 2.5 0c0.9 1.7 1.6 1.7 2.5 0c0.9 -1.7 1.6 -1.7 2.5 0c0.9 1.7 1.6 1.7 2.5 0"); animation-timing-function: linear; }
  51.2% { d: path("M7 12c0.9 -1.7 1.6 -1.7 2.5 0c0.9 1.7 1.6 1.7 2.5 0c0.9 -1.7 1.6 -1.7 2.5 0c0.9 1.7 1.6 1.7 2.5 0"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58.4%, 100% { d: path("M7 12c0.9 0 1.6 0 2.5 0c0.9 0 1.6 0 2.5 0c0.9 0 1.6 0 2.5 0c0.9 0 1.6 0 2.5 0"); }
}
@keyframes la-scan-text-three {
  0% { d: path("M7 16c1.08 0 1.92 0 3 0c1.08 0 1.92 0 3 0"); animation-timing-function: linear; }
  11.2% { d: path("M7 16c1.08 0 1.92 0 3 0c1.08 0 1.92 0 3 0"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.6% { d: path("M7 16c1.08 -1.7 1.92 -1.7 3 0c1.08 1.7 1.92 1.7 3 0"); animation-timing-function: linear; }
  61.2% { d: path("M7 16c1.08 -1.7 1.92 -1.7 3 0c1.08 1.7 1.92 1.7 3 0"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68.4%, 100% { d: path("M7 16c1.08 0 1.92 0 3 0c1.08 0 1.92 0 3 0"); }
}
@keyframes la-scan-text-show-laser {
  0% { opacity: 0; transform: translateY(-6.6px); animation-timing-function: steps(1, end); }
  33.6% { opacity: 1; transform: translateY(-6.6px); animation-timing-function: cubic-bezier(.4, .1, .6, .9); }
  68.8% { opacity: 1; transform: translateY(7.4px); animation-timing-function: steps(1, end); }
  68.88%, 100% { opacity: 0; transform: translateY(7.4px); }
}
@media (prefers-reduced-motion: reduce) { .la-scan-text .la-scan-text__frame, .la-scan-text .la-scan-text__one, .la-scan-text .la-scan-text__two, .la-scan-text .la-scan-text__three, .la-scan-text .la-scan-text__fx-laser { animation: none !important; } }
`

export function ScanTextIcon({ size = 24, animate, className, ...props }: ScanTextIconProps) {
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
      className={`la-scan-text${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-scan-text-slit-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-scan-text__fx-laser" stroke="#000" strokeWidth="3.8" d="M2 12h20" />
        </mask>
      </defs>
      <g className="la-scan-text__frame">
        <path d="M3 7V5a2 2 0 0 1 2-2h2" />
        <path d="M17 3h2a2 2 0 0 1 2 2v2" />
        <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
        <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
      </g>
      <g mask={`url(#la-scan-text-slit-${uid})`}>
        <path className="la-scan-text__one" d="M7 8h8" />
        <path className="la-scan-text__two" d="M7 12h10" />
        <path className="la-scan-text__three" d="M7 16h6" />
      </g>
      <path className="la-scan-text__fx-laser" strokeWidth={1.4} d="M4.8 12h14.4" />
    </svg>
  )
}

export default ScanTextIcon
