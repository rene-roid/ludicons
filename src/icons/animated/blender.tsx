import { type SVGProps, useId } from 'react'

export interface BlenderIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Blending: the button is pressed and the drink whirls into a dark smoothie that climbs up the jar in choppy waves,
// rattling the lid, until the motor stops and it drains out of the jar, leaving the level line behind.
const css = `
.la-blender .la-blender__fx-drink { opacity: 0; }
.la-blender .la-blender__dot { transform-box: fill-box; transform-origin: center; }
.la-blender:hover .la-blender__dot, .la-blender.la-on .la-blender__dot { animation: la-blender-dot 1.2s both; }
.la-blender:hover .la-blender__lid, .la-blender.la-on .la-blender__lid { animation: la-blender-lid 1.2s both; }
.la-blender:hover .la-blender__liquid, .la-blender.la-on .la-blender__liquid { animation: la-blender-liquid 1.2s both; }
.la-blender:hover .la-blender__fx-drink, .la-blender.la-on .la-blender__fx-drink { animation: la-blender-drink 1.2s both; }
.la-blender:hover .la-blender__fx-drink-a, .la-blender.la-on .la-blender__fx-drink-a { animation: la-blender-drink-a 1.2s both; }
.la-blender:hover .la-blender__fx-drink-b, .la-blender.la-on .la-blender__fx-drink-b { animation: la-blender-drink-b 1.2s both; }
@keyframes la-blender-dot {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  5%, 68.33% { transform: scale(1.7); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75%, 100% { transform: none; }
}
@keyframes la-blender-lid {
  0%, 27.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.67% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36.67% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.67% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46.67% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51.67% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56.67%, 100% { transform: none; }
}
@keyframes la-blender-liquid {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  12.5% { opacity: 0; animation-timing-function: steps(1, end); }
  78%, 100% { opacity: 1; }
}
@keyframes la-blender-drink {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  12.5% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.5%, 66.67% { opacity: 1; transform: translateY(-3.2px); animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  78% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, .4, .6, 1); }
  96% { opacity: 1; transform: translateY(8.4px); animation-timing-function: steps(1, end); }
  96.1%, 100% { opacity: 0; transform: translateY(8.4px); }
}
@keyframes la-blender-drink-a {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  17.92% { opacity: 0; animation-timing-function: steps(1, end); }
  23.33% { opacity: 1; animation-timing-function: steps(1, end); }
  28.75% { opacity: 0; animation-timing-function: steps(1, end); }
  34.17% { opacity: 1; animation-timing-function: steps(1, end); }
  39.58% { opacity: 0; animation-timing-function: steps(1, end); }
  45% { opacity: 1; animation-timing-function: steps(1, end); }
  50.42% { opacity: 0; animation-timing-function: steps(1, end); }
  55.83% { opacity: 1; animation-timing-function: steps(1, end); }
  61.25% { opacity: 0; animation-timing-function: steps(1, end); }
  66.67%, 100% { opacity: 1; }
}
@keyframes la-blender-drink-b {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17.92% { opacity: 1; animation-timing-function: steps(1, end); }
  23.33% { opacity: 0; animation-timing-function: steps(1, end); }
  28.75% { opacity: 1; animation-timing-function: steps(1, end); }
  34.17% { opacity: 0; animation-timing-function: steps(1, end); }
  39.58% { opacity: 1; animation-timing-function: steps(1, end); }
  45% { opacity: 0; animation-timing-function: steps(1, end); }
  50.42% { opacity: 1; animation-timing-function: steps(1, end); }
  55.83% { opacity: 0; animation-timing-function: steps(1, end); }
  61.25% { opacity: 1; animation-timing-function: steps(1, end); }
  66.67%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-blender .la-blender__dot, .la-blender .la-blender__lid, .la-blender .la-blender__liquid, .la-blender .la-blender__fx-drink, .la-blender .la-blender__fx-drink-a, .la-blender .la-blender__fx-drink-b { animation: none !important; } }
`

export function BlenderIcon({ size = 24, animate, className, ...props }: BlenderIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const jarId = `la-blender-jar-${uid}`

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
      className={`la-blender${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={jarId}>
          <path d="M7 2h10l-1 12.5H8z" />
        </clipPath>
      </defs>
      <path d="M8 14a2 2 0 0 0-1.963 1.615l-1.018 5.193A1 1 0 0 0 6 22h12a1 1 0 0 0 .981-1.192l-1.018-5.193A2 2 0 0 0 16 14z" />
      <path d="m17 2-1 12" />
      <path d="M8.006 14 7 2" />
      <path className="la-blender__liquid" d="M7.565 8.787A5 5 0 0 0 12 8a5 5 0 0 1 4.56-.75" />
      <g clipPath={`url(#${jarId})`}>
        <g className="la-blender__fx-drink">
          <path className="la-blender__fx-drink-a" fill="currentColor" stroke="none" d="M6 9A5.4 5.4 0 0 0 12 7.4 5.4 5.4 0 0 1 18 6.4V20H6z" />
          <path className="la-blender__fx-drink-b" fill="currentColor" stroke="none" d="M18 9A5.4 5.4 0 0 1 12 7.4 5.4 5.4 0 0 0 6 6.4V20H18z" />
        </g>
      </g>
      <path className="la-blender__lid" d="M19 2H5a2 2 0 0 0-2 2v5a2 2 0 0 0 .688 1.5" />
      <path className="la-blender__dot" d="M12 18h.01" />
    </svg>
  )
}

export default BlenderIcon
