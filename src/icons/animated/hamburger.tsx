import type { SVGProps } from 'react'

export interface HamburgerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Built to order: the burger is thrown open into its layers, bun, patty with melting cheese, bun, and they drop back onto
// each other one by one, clap, clap, the bottom bun taking each hit. The top bun rises out of the frame, so overflow is visible.
const css = `
.la-hamburger { overflow: visible; }
.la-hamburger .la-hamburger__fx-bun-line { opacity: 0; }
.la-hamburger .la-hamburger__fx-patty-line { opacity: 0; }
.la-hamburger .la-hamburger__fx-base-line { opacity: 0; }
.la-hamburger:hover .la-hamburger__bun, .la-hamburger.la-on .la-hamburger__bun { animation: la-hamburger-bun 1s both; }
.la-hamburger:hover .la-hamburger__patty, .la-hamburger.la-on .la-hamburger__patty { animation: la-hamburger-patty 1s both; }
.la-hamburger:hover .la-hamburger__base, .la-hamburger.la-on .la-hamburger__base { animation: la-hamburger-base 1s both; }
.la-hamburger:hover .la-hamburger__fx-bun-line, .la-hamburger.la-on .la-hamburger__fx-bun-line { animation: la-hamburger-fx-bun-line 1s both; }
.la-hamburger:hover .la-hamburger__fx-patty-line, .la-hamburger.la-on .la-hamburger__fx-patty-line { animation: la-hamburger-fx-patty-line 1s both; }
.la-hamburger:hover .la-hamburger__fx-base-line, .la-hamburger.la-on .la-hamburger__fx-base-line { animation: la-hamburger-fx-base-line 1s both; }
@keyframes la-hamburger-bun {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23% { transform: translateY(-8px); }
  56% { transform: translateY(-8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70% { transform: translateY(0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80% { transform: none; }
  100% { transform: none; }
}
@keyframes la-hamburger-patty {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20% { transform: translateY(-4.5px); }
  33% { transform: translateY(-4.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44% { transform: translateY(0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52% { transform: none; }
  69% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70% { transform: translateY(0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80% { transform: none; }
  100% { transform: none; }
}
@keyframes la-hamburger-base {
  0% { transform: none; }
  43% { transform: none; }
  44% { transform: translateY(0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52% { transform: none; }
  69% { transform: none; }
  70% { transform: translateY(0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80% { transform: none; }
  100% { transform: none; }
}
@keyframes la-hamburger-fx-bun-line {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2% { opacity: 1; animation-timing-function: steps(1, end); }
  70% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-hamburger-fx-patty-line {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2% { opacity: 1; animation-timing-function: steps(1, end); }
  44% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-hamburger-fx-base-line {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2% { opacity: 1; animation-timing-function: steps(1, end); }
  44% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-hamburger .la-hamburger__bun, .la-hamburger .la-hamburger__patty, .la-hamburger .la-hamburger__base, .la-hamburger .la-hamburger__fx-bun-line, .la-hamburger .la-hamburger__fx-patty-line, .la-hamburger .la-hamburger__fx-base-line { animation: none !important; } }
`

export function HamburgerIcon({ size = 24, animate, className, ...props }: HamburgerIconProps) {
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
      className={`la-hamburger${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-hamburger__base">
        <path d="M5 16a2 2 0 0 0-2 2 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 2 2 0 0 0-2-2" />
        <path className="la-hamburger__fx-base-line" d="M5 16h14" />
      </g>
      <g className="la-hamburger__patty">
        <path d="M12 16H4a2 2 0 1 1 0-4h16a2 2 0 1 1 0 4h-4.25" />
        <path d="m6.67 12 6.13 4.6a2 2 0 0 0 2.8-.4l3.15-4.2" />
        <path className="la-hamburger__fx-patty-line" d="M4 12h16" />
      </g>
      <g className="la-hamburger__bun">
        <path d="M5 12a2 2 0 0 1-2-2 9 7 0 0 1 18 0 2 2 0 0 1-2 2" />
        <path className="la-hamburger__fx-bun-line" d="M5 12h14" />
      </g>
    </svg>
  )
}

export default HamburgerIcon
