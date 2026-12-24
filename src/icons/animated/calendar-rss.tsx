import type { SVGProps } from 'react'

export interface CalendarRssIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The feed publishes, twice: the dot winds back into its corner and punches forward, every punch throws a fresh
// wave (__fx) out of it that shoves the others along (inner to outer, outer off the feed), and every wave turns a
// page of the calendar up over the rings. The turning leaf's edge is as short as the outline's bottom while it is
// beside the feed, and only goes full width once it is above it.
const css = `
.la-calendar-rss .la-calendar-rss__fx-leaf { opacity: 0; transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-rss .la-calendar-rss__fx-short, .la-calendar-rss .la-calendar-rss__fx-full { opacity: 0; }
.la-calendar-rss .la-calendar-rss__inner, .la-calendar-rss .la-calendar-rss__outer, .la-calendar-rss .la-calendar-rss__fx-new { transform-box: view-box; transform-origin: 13px 21px; }
.la-calendar-rss .la-calendar-rss__fx-new { opacity: 0; }
.la-calendar-rss:hover .la-calendar-rss__page, .la-calendar-rss.la-on .la-calendar-rss__page { animation: la-calendar-rss-jolt 1.25s both; }
.la-calendar-rss:hover .la-calendar-rss__head, .la-calendar-rss.la-on .la-calendar-rss__head { animation: la-calendar-rss-head 1.25s both; }
.la-calendar-rss:hover .la-calendar-rss__fx-leaf, .la-calendar-rss.la-on .la-calendar-rss__fx-leaf { animation: la-calendar-rss-leaf 1.25s both; }
.la-calendar-rss:hover .la-calendar-rss__fx-short, .la-calendar-rss.la-on .la-calendar-rss__fx-short { animation: la-calendar-rss-short 1.25s both; }
.la-calendar-rss:hover .la-calendar-rss__fx-full, .la-calendar-rss.la-on .la-calendar-rss__fx-full { animation: la-calendar-rss-full 1.25s both; }
.la-calendar-rss:hover .la-calendar-rss__dot, .la-calendar-rss.la-on .la-calendar-rss__dot { animation: la-calendar-rss-dot 1.25s both; }
.la-calendar-rss:hover .la-calendar-rss__outer, .la-calendar-rss.la-on .la-calendar-rss__outer { animation: la-calendar-rss-outer 1.25s linear both; }
.la-calendar-rss:hover .la-calendar-rss__inner, .la-calendar-rss.la-on .la-calendar-rss__inner { animation: la-calendar-rss-inner 1.25s linear both; }
.la-calendar-rss:hover .la-calendar-rss__fx-new, .la-calendar-rss.la-on .la-calendar-rss__fx-new { animation: la-calendar-rss-new 1.25s linear both; }
@keyframes la-calendar-rss-dot {
  0% { transform: none; animation-timing-function: ease-in-out; }
  11% { transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  18% { transform: translate(.8px, -.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26%, 37% { transform: none; animation-timing-function: ease-in-out; }
  46% { transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54% { transform: translate(.8px, -.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64%, 100% { transform: none; }
}
@keyframes la-calendar-rss-outer {
  0%, 16.8% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  19.2% { opacity: 1; transform: scale(1.03); stroke-width: 1.942; stroke-dasharray: 0.72 2; stroke-dashoffset: -0.14; }
  21.6% { opacity: 1; transform: scale(1.065); stroke-width: 1.878; stroke-dasharray: 0.46 2; stroke-dashoffset: -0.27; }
  24% { opacity: 1; transform: scale(1.1); stroke-width: 1.818; stroke-dasharray: 0.2 2; stroke-dashoffset: -0.4; }
  24.01%, 37.99% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  38%, 52.8% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  55.2% { opacity: 1; transform: scale(1.03); stroke-width: 1.942; stroke-dasharray: 0.72 2; stroke-dashoffset: -0.14; }
  57.6% { opacity: 1; transform: scale(1.065); stroke-width: 1.878; stroke-dasharray: 0.46 2; stroke-dashoffset: -0.27; }
  60% { opacity: 1; transform: scale(1.1); stroke-width: 1.818; stroke-dasharray: 0.2 2; stroke-dashoffset: -0.4; }
  60.01%, 73.99% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  74%, 100% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
}
@keyframes la-calendar-rss-inner {
  0%, 18% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  22% { opacity: 1; transform: scale(1.12); stroke-width: 1.786; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  26% { opacity: 1; transform: scale(1.4); stroke-width: 1.429; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  30% { opacity: 1; transform: scale(1.72); stroke-width: 1.163; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  34% { opacity: 1; transform: scale(1.93); stroke-width: 1.036; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  38% { opacity: 1; transform: scale(2); stroke-width: 1; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  38.01%, 38.79% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  38.8%, 54% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  58% { opacity: 1; transform: scale(1.12); stroke-width: 1.786; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  62% { opacity: 1; transform: scale(1.4); stroke-width: 1.429; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  66% { opacity: 1; transform: scale(1.72); stroke-width: 1.163; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  70% { opacity: 1; transform: scale(1.93); stroke-width: 1.036; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  74% { opacity: 1; transform: scale(2); stroke-width: 1; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  74.01%, 74.79% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  74.8%, 100% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
}
@keyframes la-calendar-rss-new {
  .01%, 22.79% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  22.8% { opacity: 1; transform: scale(0.6); stroke-width: 3.333; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  26.8% { opacity: 1; transform: scale(0.8); stroke-width: 2.5; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  30.8% { opacity: 1; transform: scale(0.92); stroke-width: 2.174; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  34.8% { opacity: 1; transform: scale(0.98); stroke-width: 2.041; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  38.8% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  38.81%, 58.79% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  58.8% { opacity: 1; transform: scale(0.6); stroke-width: 3.333; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  62.8% { opacity: 1; transform: scale(0.8); stroke-width: 2.5; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  66.8% { opacity: 1; transform: scale(0.92); stroke-width: 2.174; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  70.8% { opacity: 1; transform: scale(0.98); stroke-width: 2.041; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  74.8% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  74.81%, 100% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
}
@keyframes la-calendar-rss-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  20.4% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  29.44% { opacity: 1; transform: translateY(-6.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  45.2% { opacity: 1; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  46% { opacity: 0; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  56.4% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  65.44% { opacity: 1; transform: translateY(-6.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  81.2% { opacity: 1; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  82%, 100% { opacity: 0; transform: translateY(-12px); }
}
@keyframes la-calendar-rss-short {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  20.4% { opacity: 1; animation-timing-function: steps(1, end); }
  43.9% { opacity: 0; animation-timing-function: steps(1, end); }
  56.4% { opacity: 1; animation-timing-function: steps(1, end); }
  79.9%, 100% { opacity: 0; }
}
@keyframes la-calendar-rss-full {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  43.9% { opacity: 1; animation-timing-function: steps(1, end); }
  46% { opacity: 0; animation-timing-function: steps(1, end); }
  79.9% { opacity: 1; animation-timing-function: steps(1, end); }
  82%, 100% { opacity: 0; }
}
@keyframes la-calendar-rss-head {
  0%, 18% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  29.44% { opacity: 1; transform: translateY(-1px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  41.36% { opacity: 1; transform: translateY(-2.8px); animation-timing-function: steps(1, end); }
  41.68% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  45.2%, 54% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  65.44% { opacity: 1; transform: translateY(-1px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  77.36% { opacity: 1; transform: translateY(-2.8px); animation-timing-function: steps(1, end); }
  77.68% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  81.2%, 100% { opacity: 1; transform: none; }
}
@keyframes la-calendar-rss-jolt {
  0%, 45.2% { transform: none; animation-timing-function: ease-out; }
  48.8% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  57.2% { transform: none; }
  81.2% { transform: none; animation-timing-function: ease-out; }
  84.8% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  93.2%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-rss .la-calendar-rss__page, .la-calendar-rss .la-calendar-rss__head, .la-calendar-rss .la-calendar-rss__fx-leaf, .la-calendar-rss .la-calendar-rss__fx-short, .la-calendar-rss .la-calendar-rss__fx-full, .la-calendar-rss .la-calendar-rss__dot, .la-calendar-rss .la-calendar-rss__outer, .la-calendar-rss .la-calendar-rss__inner, .la-calendar-rss .la-calendar-rss__fx-new { animation: none !important; } }
`

export function CalendarRssIcon({ size = 24, animate, className, ...props }: CalendarRssIconProps) {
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
      className={`la-calendar-rss${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-calendar-rss__page">
        <path d="M16 2v3" />
        <path d="M21 12.05V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4" />
        <path className="la-calendar-rss__head" d="M3 9h18" />
        <path d="M8 2v3" />
        {/* the turning leaf's bottom edge: short while it is beside the feed, full width above it */}
        <g className="la-calendar-rss__fx-leaf">
          <path className="la-calendar-rss__fx-short" d="M3.5 21h6.5" />
          <path className="la-calendar-rss__fx-full" d="M3.5 21h17" />
        </g>
      </g>
      <path className="la-calendar-rss__outer" pathLength={1} d="M13 13a8 8 0 0 1 8 8" />
      <path className="la-calendar-rss__inner" pathLength={1} d="M13 17a4 4 0 0 1 4 4" />
      <path className="la-calendar-rss__fx-new" pathLength={1} d="M13 17a4 4 0 0 1 4 4" />
      <path className="la-calendar-rss__dot" d="M13 21h.01" />
    </svg>
  )
}

export default CalendarRssIcon
