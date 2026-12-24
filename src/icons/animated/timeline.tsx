import { type SVGProps, useId } from 'react'

export interface TimelineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// History happens: a marker runs down the dotted line, drawing it solid, and at each date the event jumps out in
// solid ink with its headline. Then the past fades from the top down.
const css = `
.la-timeline .la-timeline__fx-now-dot { transform-box: view-box; transform-origin: 4px 4px; }
.la-timeline .la-timeline__fx-now { opacity: 0; }
.la-timeline .la-timeline__fx-past { opacity: 0; }
.la-timeline .la-timeline__fx-date-a { opacity: 0; }
.la-timeline .la-timeline__fx-date-a-ink { opacity: 0; }
.la-timeline .la-timeline__fx-date-b { opacity: 0; }
.la-timeline .la-timeline__fx-date-b-ink { opacity: 0; }
.la-timeline .la-timeline__fx-date-c { opacity: 0; }
.la-timeline .la-timeline__fx-date-c-ink { opacity: 0; }
.la-timeline:hover .la-timeline__fx-now-dot, .la-timeline.la-on .la-timeline__fx-now-dot { animation: la-timeline-now 1.2s both; }
.la-timeline:hover .la-timeline__fx-now, .la-timeline.la-on .la-timeline__fx-now { animation: la-timeline-now-show 1.2s both; }
.la-timeline:hover .la-timeline__fx-past-line, .la-timeline.la-on .la-timeline__fx-past-line { animation: la-timeline-past 1.2s both; }
.la-timeline:hover .la-timeline__fx-past, .la-timeline.la-on .la-timeline__fx-past { animation: la-timeline-past-show 1.2s both; }
.la-timeline:hover .la-timeline__tag-a, .la-timeline.la-on .la-timeline__tag-a { animation: la-timeline-tag-a-hide 1.2s both; }
.la-timeline:hover .la-timeline__fx-date-a, .la-timeline.la-on .la-timeline__fx-date-a { animation: la-timeline-date-a-show 1.2s both; }
.la-timeline:hover .la-timeline__fx-date-a-out, .la-timeline.la-on .la-timeline__fx-date-a-out { animation: la-timeline-out-a 1.2s both; }
.la-timeline:hover .la-timeline__fx-date-a-ink, .la-timeline.la-on .la-timeline__fx-date-a-ink { animation: la-timeline-date-a-ink-show 1.2s both; }
.la-timeline:hover .la-timeline__tag-b, .la-timeline.la-on .la-timeline__tag-b { animation: la-timeline-tag-b-hide 1.2s both; }
.la-timeline:hover .la-timeline__fx-date-b, .la-timeline.la-on .la-timeline__fx-date-b { animation: la-timeline-date-b-show 1.2s both; }
.la-timeline:hover .la-timeline__fx-date-b-out, .la-timeline.la-on .la-timeline__fx-date-b-out { animation: la-timeline-out-b 1.2s both; }
.la-timeline:hover .la-timeline__fx-date-b-ink, .la-timeline.la-on .la-timeline__fx-date-b-ink { animation: la-timeline-date-b-ink-show 1.2s both; }
.la-timeline:hover .la-timeline__tag-c, .la-timeline.la-on .la-timeline__tag-c { animation: la-timeline-tag-c-hide 1.2s both; }
.la-timeline:hover .la-timeline__fx-date-c, .la-timeline.la-on .la-timeline__fx-date-c { animation: la-timeline-date-c-show 1.2s both; }
.la-timeline:hover .la-timeline__fx-date-c-out, .la-timeline.la-on .la-timeline__fx-date-c-out { animation: la-timeline-out-c 1.2s both; }
.la-timeline:hover .la-timeline__fx-date-c-ink, .la-timeline.la-on .la-timeline__fx-date-c-ink { animation: la-timeline-date-c-ink-show 1.2s both; }
@keyframes la-timeline-now {
  0% { transform: scale(0.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  9.17% { transform: none; animation-timing-function: linear; }
  12.5% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  29.17% { transform: translate(0px, 8px) scale(1); animation-timing-function: linear; }
  34.17% { transform: translate(0px, 8px) scale(1); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  50.83% { transform: translate(0px, 16px) scale(1); animation-timing-function: linear; }
  71.67% { transform: translate(0px, 16px) scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { transform: translate(0px, 16px) scale(0.4); }
}
@keyframes la-timeline-now-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.08% { opacity: 1; animation-timing-function: steps(1, end); }
  80.17%, 100% { opacity: 0; }
}
@keyframes la-timeline-past {
  0% { stroke-dasharray: 0 40; stroke-dashoffset: 0; animation-timing-function: linear; }
  12.5% { stroke-dasharray: 0 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  29.17% { stroke-dasharray: 8 40; stroke-dashoffset: 0; animation-timing-function: linear; }
  34.17% { stroke-dasharray: 8 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  50.83% { stroke-dasharray: 16 40; stroke-dashoffset: 0; animation-timing-function: linear; }
  73.33% { stroke-dasharray: 16 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33%, 100% { stroke-dasharray: 0.1 40; stroke-dashoffset: -15.9; }
}
@keyframes la-timeline-past-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12.5% { opacity: 1; animation-timing-function: steps(1, end); }
  93.33%, 100% { opacity: 0; }
}
@keyframes la-timeline-tag-a-hide {
  0% { visibility: visible; animation-timing-function: steps(1, end); }
  0.83% { visibility: hidden; animation-timing-function: steps(1, end); }
  84.25%, 100% { visibility: visible; }
}
@keyframes la-timeline-date-a-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.83% { opacity: 1; animation-timing-function: steps(1, end); }
  84.25%, 100% { opacity: 0; }
}
@keyframes la-timeline-out-a {
  0% { transform: none; animation-timing-function: linear; }
  0.83% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  11.67% { transform: translate(2px, 0px); animation-timing-function: linear; }
  73.33% { transform: translate(2px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.17%, 100% { transform: none; }
}
@keyframes la-timeline-date-a-ink-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.5% { opacity: 1; animation-timing-function: steps(1, end); }
  76.67%, 100% { opacity: 0; }
}
@keyframes la-timeline-tag-b-hide {
  0% { visibility: visible; animation-timing-function: steps(1, end); }
  22.08% { visibility: hidden; animation-timing-function: steps(1, end); }
  90.92%, 100% { visibility: visible; }
}
@keyframes la-timeline-date-b-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  22.08% { opacity: 1; animation-timing-function: steps(1, end); }
  90.92%, 100% { opacity: 0; }
}
@keyframes la-timeline-out-b {
  0% { transform: none; animation-timing-function: linear; }
  22.08% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.92% { transform: translate(2px, 0px); animation-timing-function: linear; }
  80% { transform: translate(2px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.83%, 100% { transform: none; }
}
@keyframes la-timeline-date-b-ink-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  23.75% { opacity: 1; animation-timing-function: steps(1, end); }
  83.33%, 100% { opacity: 0; }
}
@keyframes la-timeline-tag-c-hide {
  0% { visibility: visible; animation-timing-function: steps(1, end); }
  43.75% { visibility: hidden; animation-timing-function: steps(1, end); }
  97.58%, 100% { visibility: visible; }
}
@keyframes la-timeline-date-c-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  43.75% { opacity: 1; animation-timing-function: steps(1, end); }
  97.58%, 100% { opacity: 0; }
}
@keyframes la-timeline-out-c {
  0% { transform: none; animation-timing-function: linear; }
  43.75% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.58% { transform: translate(2px, 0px); animation-timing-function: linear; }
  86.67% { transform: translate(2px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.5%, 100% { transform: none; }
}
@keyframes la-timeline-date-c-ink-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  45.42% { opacity: 1; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-timeline .la-timeline__fx-now-dot, .la-timeline .la-timeline__fx-now, .la-timeline .la-timeline__fx-past-line, .la-timeline .la-timeline__fx-past, .la-timeline .la-timeline__tag-a, .la-timeline .la-timeline__fx-date-a, .la-timeline .la-timeline__fx-date-a-out, .la-timeline .la-timeline__fx-date-a-ink, .la-timeline .la-timeline__tag-b, .la-timeline .la-timeline__fx-date-b, .la-timeline .la-timeline__fx-date-b-out, .la-timeline .la-timeline__fx-date-b-ink, .la-timeline .la-timeline__tag-c, .la-timeline .la-timeline__fx-date-c, .la-timeline .la-timeline__fx-date-c-out, .la-timeline .la-timeline__fx-date-c-ink { animation: none !important; } }
`

export function TimelineIcon({ size = 24, animate, className, ...props }: TimelineIconProps) {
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
      className={`la-timeline${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-timeline-text-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path stroke="#000" strokeWidth={1.7} d="M11.6 4h5M11.6 12h3M11.6 20h5" />
        </mask>
      </defs>
      <path d="M4 4h.01" />
      <path d="M4 8h.01" />
      <path d="M4 12h.01" />
      <path d="M4 16h.01" />
      <path d="M4 20h.01" />
      <path className="la-timeline__tag-a" d="M9.414 5.414A2 2 0 0 0 10.828 6H19a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1h-8.172a2 2 0 0 0-1.414.586L8 4z" />
      <path className="la-timeline__tag-b" d="M9.414 13.414a2 2 0 0 0 1.414.586H19a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-8.172a2 2 0 0 0-1.414.586L8 12z" />
      <path className="la-timeline__tag-c" d="M9.414 21.414a2 2 0 0 0 1.414.586H19a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-8.172a2 2 0 0 0-1.414.586L8 20z" />
      <g className="la-timeline__fx-past">
        <path className="la-timeline__fx-past-line" d="M4 4v16" />
      </g>
      <g className="la-timeline__fx-now">
        <circle className="la-timeline__fx-now-dot" fill="currentColor" stroke="none" cx="4" cy="4" r="2.5" />
      </g>
      <g className="la-timeline__fx-date-a">
        <g className="la-timeline__fx-date-a-out">
          <path className="la-timeline__fx-date-a-line" d="M9.414 5.414A2 2 0 0 0 10.828 6H19a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1h-8.172a2 2 0 0 0-1.414.586L8 4z" />
          <path className="la-timeline__fx-date-a-ink" mask={`url(#la-timeline-text-${uid})`} fill="currentColor" d="M9.414 5.414A2 2 0 0 0 10.828 6H19a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1h-8.172a2 2 0 0 0-1.414.586L8 4z" />
        </g>
      </g>
      <g className="la-timeline__fx-date-b">
        <g className="la-timeline__fx-date-b-out">
          <path className="la-timeline__fx-date-b-line" d="M9.414 13.414a2 2 0 0 0 1.414.586H19a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-8.172a2 2 0 0 0-1.414.586L8 12z" />
          <path className="la-timeline__fx-date-b-ink" mask={`url(#la-timeline-text-${uid})`} fill="currentColor" d="M9.414 13.414a2 2 0 0 0 1.414.586H19a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-8.172a2 2 0 0 0-1.414.586L8 12z" />
        </g>
      </g>
      <g className="la-timeline__fx-date-c">
        <g className="la-timeline__fx-date-c-out">
          <path className="la-timeline__fx-date-c-line" d="M9.414 21.414a2 2 0 0 0 1.414.586H19a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-8.172a2 2 0 0 0-1.414.586L8 20z" />
          <path className="la-timeline__fx-date-c-ink" mask={`url(#la-timeline-text-${uid})`} fill="currentColor" d="M9.414 21.414a2 2 0 0 0 1.414.586H19a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-8.172a2 2 0 0 0-1.414.586L8 20z" />
        </g>
      </g>
    </svg>
  )
}

export default TimelineIcon
