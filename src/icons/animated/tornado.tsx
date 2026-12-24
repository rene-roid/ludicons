import { type SVGProps } from 'react'

export interface TornadoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Whirling: the twist runs down the funnel from the cloud to the ground, each layer swinging round a little later and
// a little wider than the one above it, and dies out in the same order.
const css = `
.la-tornado:hover .la-tornado__turn-1, .la-tornado.la-on .la-tornado__turn-1 { animation: la-tornado-turn-1 1s both; }
.la-tornado:hover .la-tornado__turn-2, .la-tornado.la-on .la-tornado__turn-2 { animation: la-tornado-turn-2 1s both; }
.la-tornado:hover .la-tornado__turn-3, .la-tornado.la-on .la-tornado__turn-3 { animation: la-tornado-turn-3 1s both; }
.la-tornado:hover .la-tornado__turn-4, .la-tornado.la-on .la-tornado__turn-4 { animation: la-tornado-turn-4 1s both; }
.la-tornado:hover .la-tornado__turn-5, .la-tornado.la-on .la-tornado__turn-5 { animation: la-tornado-turn-5 1s both; }
@keyframes la-tornado-turn-1 {
  0%, 1% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .6, 1); }
  17% { transform: translate(1.3px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  43% { transform: translate(-1.3px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  62% { transform: translate(0.59px, 0px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  79%, 100% { transform: none; }
}
@keyframes la-tornado-turn-2 {
  0%, 5% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .6, 1); }
  22% { transform: translate(2.5px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  48% { transform: translate(-2.5px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  67% { transform: translate(1.13px, 0px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-tornado-turn-3 {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .6, 1); }
  27% { transform: translate(3px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  53% { transform: translate(-3px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  72% { transform: translate(1.35px, 0px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  89%, 100% { transform: none; }
}
@keyframes la-tornado-turn-4 {
  0%, 15% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .6, 1); }
  32% { transform: translate(3.8px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  58% { transform: translate(-3.8px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  77% { transform: translate(1.71px, 0px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-tornado-turn-5 {
  0%, 20% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .6, 1); }
  37% { transform: translate(4.6px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  63% { transform: translate(-4.6px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  82% { transform: translate(2.07px, 0px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  99%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-tornado .la-tornado__turn-1, .la-tornado .la-tornado__turn-2, .la-tornado .la-tornado__turn-3, .la-tornado .la-tornado__turn-4, .la-tornado .la-tornado__turn-5 { animation: none !important; } }
`

export function TornadoIcon({ size = 24, animate, className, ...props }: TornadoIconProps) {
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
      className={`la-tornado${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-tornado__turn-1" d="M21 4H3" />
      <path className="la-tornado__turn-2" d="M18 8H6" />
      <path className="la-tornado__turn-3" d="M19 12H9" />
      <path className="la-tornado__turn-4" d="M16 16h-6" />
      <path className="la-tornado__turn-5" d="M11 20H9" />
    </svg>
  )
}

export default TornadoIcon
