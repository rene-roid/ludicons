import type { SVGProps } from 'react'

export interface BelarusianRubleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rung up on the till: the sign rises on its toes, is punched down like a register key and squashes flat, then
// the till springs it back up past its height; the loose crossbar is carried down with it, flung up as it
// springs and rattles before it settles.
const css = `
.la-belarusian-ruble .la-belarusian-ruble__sign { transform-box: view-box; transform-origin: 11px 21px; }
.la-belarusian-ruble .la-belarusian-ruble__bar { transform-box: fill-box; transform-origin: 30% 50%; }
.la-belarusian-ruble:hover .la-belarusian-ruble__sign, .la-belarusian-ruble.la-on .la-belarusian-ruble__sign { animation: la-belarusian-ruble-press 1s both; }
.la-belarusian-ruble:hover .la-belarusian-ruble__bar, .la-belarusian-ruble.la-on .la-belarusian-ruble__bar { animation: la-belarusian-ruble-rattle 1s both; }
@keyframes la-belarusian-ruble-press {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20% { transform: scale(.95, 1.07); animation-timing-function: cubic-bezier(.7, 0, 1, .5); }
  29% { transform: scale(1.12, .68); animation-timing-function: ease-in-out; }
  37% { transform: scale(1.1, .7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49% { transform: scale(.93, 1.13); animation-timing-function: ease-in-out; }
  61% { transform: scale(1.04, .95); animation-timing-function: ease-in-out; }
  72% { transform: scale(.99, 1.02); animation-timing-function: ease-in-out; }
  82%, 100% { transform: none; }
}
@keyframes la-belarusian-ruble-rattle {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20% { transform: translateY(-.35px); animation-timing-function: cubic-bezier(.7, 0, 1, .5); }
  30% { transform: translateY(2px) scaleX(1.12); animation-timing-function: ease-out; }
  37% { transform: translateY(1.6px) scaleX(1.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51% { transform: translateY(-2.4px) rotate(-12deg); animation-timing-function: ease-in-out; }
  60% { transform: translateY(-.5px) rotate(9deg); animation-timing-function: ease-in-out; }
  68% { transform: translateY(.3px) rotate(-6deg); animation-timing-function: ease-in-out; }
  76% { transform: rotate(3deg); animation-timing-function: ease-in-out; }
  85% { transform: rotate(-1deg); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-belarusian-ruble .la-belarusian-ruble__sign, .la-belarusian-ruble .la-belarusian-ruble__bar { animation: none !important; } }
`

export function BelarusianRubleIcon({ size = 24, animate, className, ...props }: BelarusianRubleIconProps) {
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
      className={`la-belarusian-ruble${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-belarusian-ruble__bar" d="M3 16h10" />
      <path className="la-belarusian-ruble__sign" d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7" />
    </svg>
  )
}

export default BelarusianRubleIcon
