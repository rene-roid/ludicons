import type { SVGProps } from 'react'

export interface LighthouseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The lamp lights up and goes round: the glare facing you swings away to the right as one long beam, passes behind
// the tower, comes out on the left, and swings to the front again, where all its rays burst out at you.
const css = `
.la-lighthouse { overflow: visible; }
.la-lighthouse .la-lighthouse__fx-beam-right, .la-lighthouse .la-lighthouse__fx-beam-left, .la-lighthouse .la-lighthouse__fx-lamp { opacity: 0; }
.la-lighthouse .la-lighthouse__fx-beam-right { transform-box: view-box; transform-origin: 17.6px 9px; }
.la-lighthouse .la-lighthouse__fx-beam-left { transform-box: view-box; transform-origin: 6.4px 9px; }
.la-lighthouse:hover .la-lighthouse__left, .la-lighthouse.la-on .la-lighthouse__left { animation: la-lighthouse-left 1.3s both; }
.la-lighthouse:hover .la-lighthouse__top, .la-lighthouse.la-on .la-lighthouse__top { animation: la-lighthouse-top 1.3s both; }
.la-lighthouse:hover .la-lighthouse__right, .la-lighthouse.la-on .la-lighthouse__right { animation: la-lighthouse-right 1.3s both; }
.la-lighthouse:hover .la-lighthouse__fx-beam-right, .la-lighthouse.la-on .la-lighthouse__fx-beam-right { animation: la-lighthouse-beam-right 1.3s both; }
.la-lighthouse:hover .la-lighthouse__fx-beam-left, .la-lighthouse.la-on .la-lighthouse__fx-beam-left { animation: la-lighthouse-beam-left 1.3s both; }
.la-lighthouse:hover .la-lighthouse__fx-lamp, .la-lighthouse.la-on .la-lighthouse__fx-lamp { animation: la-lighthouse-lamp 1.3s both; }
.la-lighthouse .la-lighthouse__ray-1 { --x: 0px; --y: 1.5px; }
.la-lighthouse .la-lighthouse__ray-2 { --x: -2.2px; --y: 1.3px; }
.la-lighthouse .la-lighthouse__ray-3 { --x: -2.2px; --y: -1.3px; }
.la-lighthouse .la-lighthouse__ray-4 { --x: -2.6px; --y: 0px; }
.la-lighthouse .la-lighthouse__ray-5 { --x: 2.6px; --y: 0px; }
.la-lighthouse .la-lighthouse__ray-6 { --x: 2.2px; --y: -1.3px; }
.la-lighthouse .la-lighthouse__ray-7 { --x: 2.2px; --y: 1.3px; }
@keyframes la-lighthouse-left {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  4% { opacity: 0; transform: translate(var(--x), var(--y)); animation-timing-function: steps(1, end); }
  71% { opacity: 1; transform: translate(var(--x), var(--y)); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  82% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-lighthouse-top {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  8% { opacity: 0; transform: translate(var(--x), var(--y)); animation-timing-function: steps(1, end); }
  71% { opacity: 1; transform: translate(var(--x), var(--y)); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  82% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-lighthouse-right {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  12% { opacity: 0; transform: translate(var(--x), var(--y)); animation-timing-function: steps(1, end); }
  71% { opacity: 1; transform: translate(var(--x), var(--y)); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  82% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-lighthouse-beam-right {
  0% { opacity: 0; transform: scale(.15, 1.25); animation-timing-function: steps(1, end); }
  10% { opacity: 1; transform: scale(.15, 1.25); animation-timing-function: cubic-bezier(.3, .4, .4, 1); }
  24% { opacity: 1; transform: none; }
  32% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, .7, .6); }
  43% { opacity: 1; transform: scale(.05, .5); animation-timing-function: steps(1, end); }
  43.1% { opacity: 0; transform: scale(.05, .5); }
  100% { opacity: 0; transform: scale(.05, .5); }
}
@keyframes la-lighthouse-beam-left {
  0% { opacity: 0; transform: scale(.05, .5); animation-timing-function: steps(1, end); }
  44% { opacity: 1; transform: scale(.05, .5); animation-timing-function: cubic-bezier(.3, .4, .4, 1); }
  57% { opacity: 1; transform: none; }
  62% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, .7, .6); }
  71% { opacity: 1; transform: scale(.15, 1.3); animation-timing-function: steps(1, end); }
  71.1% { opacity: 0; transform: scale(.15, 1.3); }
  100% { opacity: 0; transform: scale(.15, 1.3); }
}
@keyframes la-lighthouse-lamp {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10% { opacity: 1; animation-timing-function: steps(1, end); }
  42% { opacity: 0; animation-timing-function: steps(1, end); }
  46% { opacity: 1; }
  86% { opacity: 1; animation-timing-function: ease-out; }
  96% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-lighthouse .la-lighthouse__left, .la-lighthouse .la-lighthouse__top, .la-lighthouse .la-lighthouse__right, .la-lighthouse .la-lighthouse__fx-beam-right, .la-lighthouse .la-lighthouse__fx-beam-left, .la-lighthouse .la-lighthouse__fx-lamp { animation: none !important; } }
`

export function LighthouseIcon({ size = 24, animate, className, ...props }: LighthouseIconProps) {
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
      className={`la-lighthouse${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-lighthouse__fx-beam-right" fill="currentColor" stroke="none" d="M18.1 7.3 26.7 3.1a.6.6 0 0 1 .9.5v10.8a.6.6 0 0 1-.9.5l-8.6-4.2a.6.6 0 0 1-.3-.5V7.8a.6.6 0 0 1 .3-.5z" />
      <path className="la-lighthouse__fx-beam-left" fill="currentColor" stroke="none" d="M5.9 7.3-2.7 3.1a.6.6 0 0 0-.9.5v10.8a.6.6 0 0 0 .9.5l8.6-4.2a.6.6 0 0 0 .3-.5V7.8a.6.6 0 0 0-.3-.5z" />
      <path className="la-lighthouse__fx-lamp" fill="currentColor" stroke="none" d="M9 11V6a3 3 0 0 1 6 0v5z" />
      <path className="la-lighthouse__top la-lighthouse__ray-1" d="M12 3V2" />
      <path d="M16.066 16.865 7 22l2-11V6a3 3 0 0 1 6 0v5l2 11" />
      <path className="la-lighthouse__right la-lighthouse__ray-2" d="m19.792 4.5.866-.5" />
      <path className="la-lighthouse__right la-lighthouse__ray-3" d="m19.797 13.5.866.5" />
      <path className="la-lighthouse__right la-lighthouse__ray-4" d="M21 9h1" />
      <path className="la-lighthouse__left la-lighthouse__ray-5" d="M3 9H2" />
      <path className="la-lighthouse__left la-lighthouse__ray-6" d="m4.203 13.5-.866.5" />
      <path className="la-lighthouse__left la-lighthouse__ray-7" d="M4.208 4.5 3.342 4" />
      <path d="M5.5 22h13" />
      <path d="m7.932 16.875 7.377-4.178" />
      <path d="M8 11h8" />
      <path d="M8 7h8" />
    </svg>
  )
}

export default LighthouseIcon
