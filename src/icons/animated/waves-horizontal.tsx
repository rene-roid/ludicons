import { type SVGProps, useId } from 'react'

export interface WavesHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thar she blows: the sea rolls, a big whale heaves its back up out of the waves and blows a fat double spout, lies there a
// moment with its tail in the air, and slips back under.
const css = `
.la-waves-horizontal .la-waves-horizontal__fx-roll, .la-waves-horizontal .la-waves-horizontal__fx-gap, .la-waves-horizontal .la-waves-horizontal__fx-whale, .la-waves-horizontal .la-waves-horizontal__fx-spout { opacity: 0; }
.la-waves-horizontal .la-waves-horizontal__fx-whale, .la-waves-horizontal .la-waves-horizontal__fx-gap { transform-box: view-box; transform-origin: 11px 13px; }
.la-waves-horizontal:hover .la-waves-horizontal__top, .la-waves-horizontal.la-on .la-waves-horizontal__top { animation: la-waves-horizontal-top 1.3s both; }
.la-waves-horizontal:hover .la-waves-horizontal__line, .la-waves-horizontal.la-on .la-waves-horizontal__line { animation: la-waves-horizontal-line 1.3s both; }
.la-waves-horizontal:hover .la-waves-horizontal__fx-roll, .la-waves-horizontal.la-on .la-waves-horizontal__fx-roll { animation: la-waves-horizontal-roll 1.3s both; }
.la-waves-horizontal:hover .la-waves-horizontal__fx-gap, .la-waves-horizontal.la-on .la-waves-horizontal__fx-gap { animation: la-waves-horizontal-gap 1.3s both; }
.la-waves-horizontal:hover .la-waves-horizontal__surf, .la-waves-horizontal.la-on .la-waves-horizontal__surf { animation: la-waves-horizontal-surf 1.3s both; }
.la-waves-horizontal:hover .la-waves-horizontal__fx-whale, .la-waves-horizontal.la-on .la-waves-horizontal__fx-whale { animation: la-waves-horizontal-gap 1.3s both; }
.la-waves-horizontal:hover .la-waves-horizontal__fx-spout, .la-waves-horizontal.la-on .la-waves-horizontal__fx-spout { animation: la-waves-horizontal-spout 1.3s both; }
@keyframes la-waves-horizontal-top {
  0% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.6% { opacity: 1;stroke-dasharray: 0.03 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  14.7% { opacity: 0;stroke-dasharray: 0.03 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  82.3% { opacity: 1;stroke-dasharray: 0.03 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  96.9% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
  100% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
}
@keyframes la-waves-horizontal-line {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.8% { opacity: 0; animation-timing-function: steps(1, end); }
  99.2% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-waves-horizontal-roll {
  0% { opacity: 0; transform: none; stroke-dasharray: 20 300; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  0.8% { opacity: 1; transform: none; stroke-dasharray: 20 300; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  2.3% { opacity: 1; transform: none; stroke-dasharray: 20 300; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.35, 0, .65, 1); }
  95.4% { opacity: 1; transform: translateX(-20px); stroke-dasharray: 20 300; stroke-dashoffset: -20; animation-timing-function: steps(1, end); }
  99.2% { opacity: 0; transform: translateX(-20px); stroke-dasharray: 20 300; stroke-dashoffset: -20; }
  100% { opacity: 0; transform: translateX(-20px); stroke-dasharray: 20 300; stroke-dashoffset: -20; }
}
@keyframes la-waves-horizontal-gap {
  0% { opacity: 0; transform: translate(0px, 13px) rotate(8deg); animation-timing-function: steps(1, end); }
  13.1% { opacity: 1; transform: translate(0px, 13px) rotate(8deg); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  33.1% { opacity: 1; transform: rotate(-2deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  50.8% { opacity: 1; transform: translate(0px, 0.8px) rotate(2deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  69.2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86.8% { opacity: 1; transform: translate(-1px, 14px) rotate(-12deg); animation-timing-function: steps(1, end); }
  86.9% { opacity: 0; transform: translate(-1px, 14px) rotate(-12deg); }
  100% { opacity: 0; transform: translate(-1px, 14px) rotate(-12deg); }
}
@keyframes la-waves-horizontal-surf {
  0% { transform: none; animation-timing-function: steps(1, end); }
  2.3% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .65, 1); }
  95.4% { transform: translateX(-20px); animation-timing-function: steps(1, end); }
  99.6% { transform: none; }
  100% { transform: none; }
}
@keyframes la-waves-horizontal-spout {
  0% { opacity: 0;stroke-dasharray: 0.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  30% { opacity: 1;stroke-dasharray: 0.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.5% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  58.5% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68.5% { opacity: 0;stroke-dasharray: 0.1 60; stroke-dashoffset: -0.95; }
  100% { opacity: 0;stroke-dasharray: 0.1 60; stroke-dashoffset: -0.95; }
}
@media (prefers-reduced-motion: reduce) { .la-waves-horizontal .la-waves-horizontal__top, .la-waves-horizontal .la-waves-horizontal__line, .la-waves-horizontal .la-waves-horizontal__fx-roll, .la-waves-horizontal .la-waves-horizontal__fx-gap, .la-waves-horizontal .la-waves-horizontal__surf, .la-waves-horizontal .la-waves-horizontal__fx-whale, .la-waves-horizontal .la-waves-horizontal__fx-spout { animation: none !important; } }
`

export function WavesHorizontalIcon({ size = 24, animate, className, ...props }: WavesHorizontalIconProps) {
  const id = `la-waves-horizontal-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-waves-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-sea`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" stroke="none">
          <rect width="24" height="24" fill="#fff" />
          <path className="la-waves-horizontal__surf" d="M2 19q2.5 2 5 0t5 0t5 0t5 0t5 0t5 0t5 0t5 0V40H2z" fill="#000" stroke="#000" strokeWidth={4.4} />
        </mask>
        <mask id={`${id}-gap`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" stroke="none">
          <rect width="24" height="24" fill="#fff" />
          <g mask={`url(#${id}-sea)`}>
            <path className="la-waves-horizontal__fx-gap" d="M2.2 13.7C2.2 9.7 4.9 7.5 8.8 7.5C12.8 7.5 14.8 9.6 16.6 10.1C17.7 10.3 18.3 9.7 18.4 8.3C16.7 8.3 15.5 7.3 15.3 5.4C17 5.2 18.3 5.7 19.2 6.8C20 5.6 21.3 5 22.9 5.1C22.8 7 21.8 8.2 20.3 8.4C20.7 13 18.5 17 15 21H5C3.2 19 2.2 16.5 2.2 13.7Z" fill="#000" stroke="#000" strokeWidth={2.6} strokeLinejoin="round" />
          </g>
        </mask>
      </defs>
      <path className="la-waves-horizontal__top" pathLength={1} d="M2 5q2.5 2 5 0t5 0 5 0 5 0" />
      <g mask={`url(#${id}-sea)`}>
        <path className="la-waves-horizontal__fx-whale" fill="currentColor" fillRule="evenodd" stroke="none" d="M2.2 13.7C2.2 9.7 4.9 7.5 8.8 7.5C12.8 7.5 14.8 9.6 16.6 10.1C17.7 10.3 18.3 9.7 18.4 8.3C16.7 8.3 15.5 7.3 15.3 5.4C17 5.2 18.3 5.7 19.2 6.8C20 5.6 21.3 5 22.9 5.1C22.8 7 21.8 8.2 20.3 8.4C20.7 13 18.5 17 15 21H5C3.2 19 2.2 16.5 2.2 13.7ZM6.2 10.7a1 1 0 0 0 0 2 1 1 0 0 0 0-2Z" />
      </g>
      <path className="la-waves-horizontal__fx-spout" pathLength={1} d="M8.8 5.3C8.8 3 7.8 1.7 6 1.7 4.7 1.7 4 2.5 4 3.6" />
      <path className="la-waves-horizontal__fx-spout" pathLength={1} d="M8.8 5.3C8.8 3 9.8 1.7 11.6 1.7 12.9 1.7 13.6 2.5 13.6 3.6" />
      <g mask={`url(#${id}-gap)`}>
        <path className="la-waves-horizontal__line" d="M2 12q2.5 2 5 0t5 0 5 0 5 0" />
        <path className="la-waves-horizontal__fx-roll" pathLength={40} d="M2 12q2.5 2 5 0t5 0t5 0t5 0t5 0t5 0t5 0t5 0" />
      </g>
      <path className="la-waves-horizontal__line" d="M2 19q2.5 2 5 0t5 0 5 0 5 0" />
      <path className="la-waves-horizontal__fx-roll" pathLength={40} d="M2 19q2.5 2 5 0t5 0t5 0t5 0t5 0t5 0t5 0t5 0" />
    </svg>
  )
}

export default WavesHorizontalIcon
