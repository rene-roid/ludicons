import { type SVGProps, useId } from 'react'

export interface RainbowPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// There is a pot of gold at the end of it: the pot pops up at the foot of the rainbow and swallows it, band by band; three fat
// coins leap out of the pot and drop back in, and it fires the whole rainbow back up across the sky.
const css = `
.la-rainbow-playful .la-rainbow-playful__fx-pot, .la-rainbow-playful .la-rainbow-playful__fx-coin-1, .la-rainbow-playful .la-rainbow-playful__fx-coin-2, .la-rainbow-playful .la-rainbow-playful__fx-coin-3 { opacity: 0; }
.la-rainbow-playful .la-rainbow-playful__fx-pot { transform-box: view-box; transform-origin: 18px 24px; }
.la-rainbow-playful:hover .la-rainbow-playful__outer, .la-rainbow-playful.la-on .la-rainbow-playful__outer { animation: la-rainbow-playful-outer 1.3s both; }
.la-rainbow-playful:hover .la-rainbow-playful__middle, .la-rainbow-playful.la-on .la-rainbow-playful__middle { animation: la-rainbow-playful-middle 1.3s both; }
.la-rainbow-playful:hover .la-rainbow-playful__inner, .la-rainbow-playful.la-on .la-rainbow-playful__inner { animation: la-rainbow-playful-inner 1.3s both; }
.la-rainbow-playful:hover .la-rainbow-playful__fx-pot, .la-rainbow-playful.la-on .la-rainbow-playful__fx-pot { animation: la-rainbow-playful-pot 1.3s both; }
.la-rainbow-playful:hover .la-rainbow-playful__fx-coin-1, .la-rainbow-playful.la-on .la-rainbow-playful__fx-coin-1 { animation: la-rainbow-playful-coin-1 1.3s both; }
.la-rainbow-playful:hover .la-rainbow-playful__fx-coin-2, .la-rainbow-playful.la-on .la-rainbow-playful__fx-coin-2 { animation: la-rainbow-playful-coin-2 1.3s both; }
.la-rainbow-playful:hover .la-rainbow-playful__fx-coin-3, .la-rainbow-playful.la-on .la-rainbow-playful__fx-coin-3 { animation: la-rainbow-playful-coin-3 1.3s both; }
@keyframes la-rainbow-playful-outer {
  0% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  11.5% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  24.5% { opacity: 1;stroke-dasharray: 0.02 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  24.6% { opacity: 0;stroke-dasharray: 0.02 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  63.1% { opacity: 1;stroke-dasharray: 0.02 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76.2% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
  100% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
}
@keyframes la-rainbow-playful-middle {
  0% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  15% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28% { opacity: 1;stroke-dasharray: 0.07 60; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  28.1% { opacity: 0;stroke-dasharray: 0.07 60; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  66.2% { opacity: 1;stroke-dasharray: 0.07 60; stroke-dashoffset: -0.98; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  79.2% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
  100% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
}
@keyframes la-rainbow-playful-inner {
  0% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  18.5% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  31.5% { opacity: 0;stroke-dasharray: 0.07 60; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  69.2% { opacity: 1;stroke-dasharray: 0.07 60; stroke-dashoffset: -0.98; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  82.3% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
  100% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
}
@keyframes la-rainbow-playful-pot {
  0% { opacity: 0; transform: translate(0px, 8px); animation-timing-function: steps(1, end); }
  4.6% { opacity: 1; transform: translate(0px, 8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.1% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  31.5% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.4% { opacity: 1; transform: scale(1.06, .92); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43.1% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  56.2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  62.3% { opacity: 1; transform: scale(1.08, .88); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68.5% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  87.7% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  98.4% { opacity: 1; transform: translate(0px, 8px); animation-timing-function: steps(1, end); }
  98.5% { opacity: 0; transform: translate(0px, 8px); }
  100% { opacity: 0; transform: translate(0px, 8px); }
}
@keyframes la-rainbow-playful-coin-1 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  29.2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  40% { opacity: 1; transform: translate(-4.5px, -13px); animation-timing-function: cubic-bezier(.6, 0, .8, .5); }
  52.2% { opacity: 1; transform: translate(-1.8px, 0px); animation-timing-function: steps(1, end); }
  52.3% { opacity: 0; transform: translate(-1.8px, 0px); }
  100% { opacity: 0; transform: translate(-1.8px, 0px); }
}
@keyframes la-rainbow-playful-coin-2 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  35% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  45.8% { opacity: 1; transform: translate(1.5px, -14px); animation-timing-function: cubic-bezier(.6, 0, .8, .5); }
  58% { opacity: 1; transform: translate(0.6px, 0px); animation-timing-function: steps(1, end); }
  58.1% { opacity: 0; transform: translate(0.6px, 0px); }
  100% { opacity: 0; transform: translate(0.6px, 0px); }
}
@keyframes la-rainbow-playful-coin-3 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  40.8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  51.5% { opacity: 1; transform: translate(-1.5px, -11px); animation-timing-function: cubic-bezier(.6, 0, .8, .5); }
  63.8% { opacity: 0; transform: translate(-0.6px, 0px); }
  100% { opacity: 0; transform: translate(-0.6px, 0px); }
}
@media (prefers-reduced-motion: reduce) { .la-rainbow-playful .la-rainbow-playful__outer, .la-rainbow-playful .la-rainbow-playful__middle, .la-rainbow-playful .la-rainbow-playful__inner, .la-rainbow-playful .la-rainbow-playful__fx-pot, .la-rainbow-playful .la-rainbow-playful__fx-coin-1, .la-rainbow-playful .la-rainbow-playful__fx-coin-2, .la-rainbow-playful .la-rainbow-playful__fx-coin-3 { animation: none !important; } }
`

export function RainbowPlayfulIcon({ size = 24, animate, className, ...props }: RainbowPlayfulIconProps) {
  const id = `la-rainbow-playful-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-rainbow-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-ground`}>
          <rect x="0" y="-2" width="24" height="26" />
        </clipPath>
        <clipPath id={`${id}-mouth`}>
          <rect x="0" y="-2" width="24" height="19" />
        </clipPath>
      </defs>
      <path className="la-rainbow-playful__outer" pathLength={1} d="M22 17a10 10 0 0 0-20 0" />
      <path className="la-rainbow-playful__middle" pathLength={1} d="M6 17a6 6 0 0 1 12 0" />
      <path className="la-rainbow-playful__inner" pathLength={1} d="M10 17a2 2 0 0 1 4 0" />
      <g clipPath={`url(#${id}-mouth)`}>
        <path className="la-rainbow-playful__fx-coin-1" fill="currentColor" fillRule="evenodd" stroke="none" d="M18 16.9a2.7 2.7 0 1 0 0 5.4 2.7 2.7 0 0 0 0-5.4zM17.5 18.3h1v2.6h-1z" />
        <path className="la-rainbow-playful__fx-coin-2" fill="currentColor" fillRule="evenodd" stroke="none" d="M18 16.9a2.7 2.7 0 1 0 0 5.4 2.7 2.7 0 0 0 0-5.4zM17.5 18.3h1v2.6h-1z" />
        <path className="la-rainbow-playful__fx-coin-3" fill="currentColor" fillRule="evenodd" stroke="none" d="M18 16.9a2.7 2.7 0 1 0 0 5.4 2.7 2.7 0 0 0 0-5.4zM17.5 18.3h1v2.6h-1z" />
      </g>
      <g clipPath={`url(#${id}-ground)`}>
        <path className="la-rainbow-playful__fx-pot" fill="currentColor" stroke="none" d="M13.4 16h9.2a1 1 0 0 1 .3 2h-.6c.5.7.7 1.4.7 2 0 1.3-.7 2.3-1.7 2.9l.5 1h-1.5l-.6-.5h-3.4l-.6.5h-1.5l.5-1c-1-.6-1.7-1.6-1.7-2.9 0-.6.2-1.3.7-2h-.6a1 1 0 0 1 .3-2z" />
      </g>
    </svg>
  )
}

export default RainbowPlayfulIcon
