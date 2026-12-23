import type { SVGProps } from 'react'

export interface ZodiacOphiuchusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The serpent slithers over its bearer: its body ripples along, one full wave, as it climbs up between the arms,
// winds down again and comes to rest where it was. The rippling snake is an __fx stand-in: a longer wave slides
// along while a dash window slides back along it, so the snake stays its own length.
const css = `
.la-zodiac-ophiuchus .la-zodiac-ophiuchus__snake { transform-box: view-box; transform-origin: 12px 10px; }
.la-zodiac-ophiuchus .la-zodiac-ophiuchus__fx-snake { opacity: 0; }
.la-zodiac-ophiuchus:hover .la-zodiac-ophiuchus__still, .la-zodiac-ophiuchus.la-on .la-zodiac-ophiuchus__still { animation: la-zodiac-ophiuchus-hide 1150ms steps(1, end) both; }
.la-zodiac-ophiuchus:hover .la-zodiac-ophiuchus__fx-snake, .la-zodiac-ophiuchus.la-on .la-zodiac-ophiuchus__fx-snake { animation: la-zodiac-ophiuchus-ripple 1150ms linear both; }
.la-zodiac-ophiuchus:hover .la-zodiac-ophiuchus__snake, .la-zodiac-ophiuchus.la-on .la-zodiac-ophiuchus__snake { animation: la-zodiac-ophiuchus-snake 1150ms linear both; }
@keyframes la-zodiac-ophiuchus-hide {
  0% { opacity: 1; }
  0.5% { opacity: 0; }
  99%, 100% { opacity: 1; }
}
@keyframes la-zodiac-ophiuchus-ripple {
  0.43% { opacity: 1; transform: none; stroke-dasharray: 20.284 200; stroke-dashoffset: -20.284; animation-timing-function: cubic-bezier(.4,0,.35,1); }
  93.91%, 99.13% { opacity: 1; transform: translateX(18px); stroke-dasharray: 20.284 200; stroke-dashoffset: 0; }
  100% { opacity: 0; transform: translateX(18px); stroke-dasharray: 20.284 200; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-ophiuchus-snake {
  0% { transform: none; animation-timing-function: ease-in-out; }
  28.7% { transform: translateY(-3.6px) scaleY(1.12); animation-timing-function: ease-in-out; }
  64.35% { transform: translateY(3.4px) scaleY(1.12); animation-timing-function: ease-in-out; }
  93.91%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-ophiuchus .la-zodiac-ophiuchus__still, .la-zodiac-ophiuchus .la-zodiac-ophiuchus__fx-snake, .la-zodiac-ophiuchus .la-zodiac-ophiuchus__snake { animation: none !important; } }
`

export function ZodiacOphiuchusIcon({ size = 24, animate, className, ...props }: ZodiacOphiuchusIconProps) {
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
      className={`la-zodiac-ophiuchus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-zodiac-ophiuchus__snake">
        <path className="la-zodiac-ophiuchus__still" d="M3 10a6.06 6.06 0 0 1 9 0 6.06 6.06 0 0 0 9 0" />
        <path className="la-zodiac-ophiuchus__fx-snake" d="M-15 10a6.06 6.06 0 0 1 9 0 6.06 6.06 0 0 0 9 0a6.06 6.06 0 0 1 9 0 6.06 6.06 0 0 0 9 0" />
      </g>
      <path d="M6 3v12a6 6 0 0 0 12 0V3" />
    </svg>
  )
}

export default ZodiacOphiuchusIcon
