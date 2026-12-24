import type { SVGProps } from 'react'

export interface SlashPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fruit slicer: the slash is drawn back up into its corner like a sword, a ball is tossed up into the middle, and the
// slash comes down through it corner to corner. The two halves part along the cut and fly off.
const css = `
.la-slash-playful .la-slash-playful__fx-ball { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-slash-playful .la-slash-playful__fx-half-a { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-slash-playful .la-slash-playful__fx-half-b { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-slash-playful:hover .la-slash-playful__blade, .la-slash-playful.la-on .la-slash-playful__blade { animation: la-slash-playful-strike 1.1s both; }
.la-slash-playful:hover .la-slash-playful__fx-ball, .la-slash-playful.la-on .la-slash-playful__fx-ball { animation: la-slash-playful-toss 1.1s both; }
.la-slash-playful:hover .la-slash-playful__fx-half-a, .la-slash-playful.la-on .la-slash-playful__fx-half-a { animation: la-slash-playful-half-a 1.1s both; }
.la-slash-playful:hover .la-slash-playful__fx-half-b, .la-slash-playful.la-on .la-slash-playful__fx-half-b { animation: la-slash-playful-half-b 1.1s both; }
@keyframes la-slash-playful-strike {
  0% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  22% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: .8; animation-timing-function: ease-out; }
  46% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: .88; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  55%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-slash-playful-toss {
  0%, 12% { opacity: 0; transform: translate(0, 9px) scale(.2); animation-timing-function: steps(1, start); }
  13% { opacity: 1; transform: translate(0, 9px) scale(.2); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  42%, 51% { opacity: 1; transform: none; animation-timing-function: steps(1, start); }
  51.5%, 100% { opacity: 0; transform: none; }
}
@keyframes la-slash-playful-half-a {
  0%, 51% { opacity: 0; transform: none; animation-timing-function: steps(1, start); }
  51.5% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60%, 70% { opacity: 1; transform: translate(-3px, -3px); animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  90% { opacity: 1; transform: translate(-7.5px, -7.5px) scale(.1); animation-timing-function: steps(1, start); }
  91%, 100% { opacity: 0; transform: translate(-7.5px, -7.5px) scale(.1); }
}
@keyframes la-slash-playful-half-b {
  0%, 51% { opacity: 0; transform: none; animation-timing-function: steps(1, start); }
  51.5% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60%, 70% { opacity: 1; transform: translate(3px, 3px); animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  90% { opacity: 1; transform: translate(7.5px, 7.5px) scale(.1); animation-timing-function: steps(1, start); }
  91%, 100% { opacity: 0; transform: translate(7.5px, 7.5px) scale(.1); }
}
@media (prefers-reduced-motion: reduce) { .la-slash-playful .la-slash-playful__blade, .la-slash-playful .la-slash-playful__fx-ball, .la-slash-playful .la-slash-playful__fx-half-a, .la-slash-playful .la-slash-playful__fx-half-b { animation: none !important; } }
`

export function SlashPlayfulIcon({ size = 24, animate, className, ...props }: SlashPlayfulIconProps) {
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
      className={`la-slash-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle className="la-slash-playful__fx-ball" fill="currentColor" stroke="none" cx="12" cy="12" r="5" />
      <path className="la-slash-playful__fx-half-a" fill="currentColor" stroke="none" d="M15.54 8.46A5 5 0 0 0 8.46 15.54Z" />
      <path className="la-slash-playful__fx-half-b" fill="currentColor" stroke="none" d="M15.54 8.46A5 5 0 0 1 8.46 15.54Z" />
      <path className="la-slash-playful__blade" pathLength={1} d="M22 2 2 22" />
    </svg>
  )
}

export default SlashPlayfulIcon
