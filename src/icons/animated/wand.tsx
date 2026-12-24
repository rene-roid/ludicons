import { type SVGProps } from 'react'

export interface WandIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One flick of the wand: its light is drawn into the tip as it swings back, it whips down, and a bright solid
// star bursts at the tip and throws the rays out all round before it shrinks to the dot.
const css = `
.la-wand .la-wand__fx-star { opacity: 0; }
.la-wand .la-wand__stick { transform-box: view-box; transform-origin: 3px 21px; }
.la-wand .la-wand__fx-star { transform-box: view-box; transform-origin: 15px 9px; }
.la-wand .la-wand__up { --x: 0px; --y: 2.4px; }
.la-wand .la-wand__up-right { --x: -1.68px; --y: 1.68px; }
.la-wand .la-wand__right { --x: -2.4px; --y: 0px; }
.la-wand .la-wand__down-right { --x: -1.68px; --y: -1.68px; }
.la-wand .la-wand__down { --x: 0px; --y: -2.4px; }
.la-wand .la-wand__left { --x: 2.4px; --y: 0px; }
.la-wand .la-wand__up-left { --x: 1.68px; --y: 1.68px; }
.la-wand:hover .la-wand__stick, .la-wand.la-on .la-wand__stick { animation: la-wand-flick 0.9s both; }
.la-wand:hover .la-wand__dot, .la-wand.la-on .la-wand__dot { animation: la-wand-dot 0.9s both; }
.la-wand:hover .la-wand__fx-star, .la-wand.la-on .la-wand__fx-star { animation: la-wand-star 0.9s both; }
.la-wand:hover .la-wand__ray, .la-wand.la-on .la-wand__ray { animation: la-wand-ray 0.9s both; }
@keyframes la-wand-flick {
  0%, 4.44% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  22.22%, 25.56% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  36.67%, 100% { transform: none; }
}
@keyframes la-wand-dot {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  14.44% { opacity: 0; animation-timing-function: steps(1, end); }
  38.89%, 100% { opacity: 1; }
}
@keyframes la-wand-star {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  36.67% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  45.56%, 50% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.11% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  71.22%, 100% { opacity: 0; transform: scale(.2); }
}
@keyframes la-wand-ray {
  0% { transform: none; stroke-width: 2px; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.44% { transform: translate(var(--x), var(--y)); stroke-width: 2px; opacity: 1; animation-timing-function: steps(1, end); }
  14.56% { transform: translate(var(--x), var(--y)); stroke-width: 3px; opacity: 0; animation-timing-function: steps(1, end); }
  46.67% { transform: translate(var(--x), var(--y)); stroke-width: 3px; opacity: 1; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  67.78%, 75.56% { transform: none; stroke-width: 3px; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.67%, 100% { transform: none; stroke-width: 2px; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-wand .la-wand__stick, .la-wand .la-wand__dot, .la-wand .la-wand__fx-star, .la-wand .la-wand__ray { animation: none !important; } }
`

export function WandIcon({ size = 24, animate, className, ...props }: WandIconProps) {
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
      className={`la-wand${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-wand__ray la-wand__up" d="M15 4V2" />
      <path className="la-wand__ray la-wand__down" d="M15 16v-2" />
      <path className="la-wand__ray la-wand__left" d="M8 9h2" />
      <path className="la-wand__ray la-wand__right" d="M20 9h2" />
      <path className="la-wand__ray la-wand__down-right" d="M17.8 11.8 19 13" />
      <path className="la-wand__dot" d="M15 9h.01" />
      <path className="la-wand__ray la-wand__up-right" d="M17.8 6.2 19 5" />
      <path className="la-wand__stick" d="m3 21 9-9" />
      <path className="la-wand__ray la-wand__up-left" d="M12.2 6.2 11 5" />
      <path className="la-wand__fx-star" fill="currentColor" stroke="none" d="M15 4.6q1.06 3.34 4.4 4.4q-3.34 1.06 -4.4 4.4q-1.06 -3.34 -4.4 -4.4q3.34 -1.06 4.4 -4.4z" />
    </svg>
  )
}

export default WandIcon
