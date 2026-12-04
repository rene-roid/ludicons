import type { SVGProps } from 'react'

export interface BelarusianRubleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rung up on the till: the sign rises on its toes, is punched down like a register key and squashes flat, then
// the till springs it back up past its height; the loose crossbar rides down with it and, as it springs,
// see-saws on the stem it crosses, rattling before it settles.
const css = `
.la-belarusian-ruble .la-belarusian-ruble__sign { transform-box: view-box; transform-origin: 11px 21px; }
.la-belarusian-ruble .la-belarusian-ruble__bar { transform-box: view-box; transform-origin: 6px 16px; }
.la-belarusian-ruble:hover .la-belarusian-ruble__sign, .la-belarusian-ruble.la-on .la-belarusian-ruble__sign { animation: la-belarusian-ruble-press 1s both; }
.la-belarusian-ruble:hover .la-belarusian-ruble__bar, .la-belarusian-ruble.la-on .la-belarusian-ruble__bar { animation: la-belarusian-ruble-rattle 1s both; }
@keyframes la-belarusian-ruble-press {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20% { transform: scale(.96, 1.06); animation-timing-function: cubic-bezier(.7, 0, 1, .5); }
  29% { transform: scale(1.08, .78); animation-timing-function: ease-in-out; }
  37% { transform: scale(1.07, .8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49% { transform: scale(.95, 1.1); animation-timing-function: ease-in-out; }
  61% { transform: scale(1.03, .96); animation-timing-function: ease-in-out; }
  72% { transform: scale(.99, 1.015); animation-timing-function: ease-in-out; }
  82%, 100% { transform: none; }
}
@keyframes la-belarusian-ruble-rattle {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20% { transform: translateY(-.3px); animation-timing-function: cubic-bezier(.7, 0, 1, .5); }
  29% { transform: translateY(1.3px) rotate(4deg); animation-timing-function: ease-out; }
  37% { transform: translateY(1.1px) rotate(3deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { transform: translateY(-.6px) rotate(-10deg); animation-timing-function: ease-in-out; }
  59% { transform: translateY(.2px) rotate(8deg); animation-timing-function: ease-in-out; }
  67% { transform: rotate(-5deg); animation-timing-function: ease-in-out; }
  75% { transform: rotate(3deg); animation-timing-function: ease-in-out; }
  84% { transform: rotate(-1.2deg); }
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
