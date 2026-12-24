import type { SVGProps } from 'react'

export interface WandPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Abracadabra: the wand is swung back while its light gathers into the dot, and one whip of it pops out a white rabbit, which
// twitches its ears; the wand swings up again and the rabbit goes off in a burst of light.
const css = `
.la-wand-playful .la-wand-playful__stick { transform-box: view-box; transform-origin: 3px 21px; }
.la-wand-playful .la-wand-playful__rays { transform-box: view-box; transform-origin: 15px 9px; }
.la-wand-playful .la-wand-playful__fx-rabbit { opacity: 0; transform-box: view-box; transform-origin: 15.5px 10px; }
.la-wand-playful .la-wand-playful__fx-head { opacity: 0; }
.la-wand-playful .la-wand-playful__fx-ear-1 { opacity: 0; transform-box: view-box; transform-origin: 14px 7px; }
.la-wand-playful .la-wand-playful__fx-ear-2 { opacity: 0; transform-box: view-box; transform-origin: 17px 7px; }
.la-wand-playful:hover .la-wand-playful__stick, .la-wand-playful.la-on .la-wand-playful__stick { animation: la-wand-playful-stick 1.15s both; }
.la-wand-playful:hover .la-wand-playful__rays, .la-wand-playful.la-on .la-wand-playful__rays { animation: la-wand-playful-rays 1.15s both; }
.la-wand-playful:hover .la-wand-playful__dot, .la-wand-playful.la-on .la-wand-playful__dot { animation: la-wand-playful-dot 1.15s both; }
.la-wand-playful:hover .la-wand-playful__fx-rabbit, .la-wand-playful.la-on .la-wand-playful__fx-rabbit { animation: la-wand-playful-rabbit 1.15s both; }
.la-wand-playful:hover .la-wand-playful__fx-head, .la-wand-playful.la-on .la-wand-playful__fx-head { animation: la-wand-playful-head 1.15s both; }
.la-wand-playful:hover .la-wand-playful__fx-ear-1, .la-wand-playful.la-on .la-wand-playful__fx-ear-1 { animation: la-wand-playful-ear-1 1.15s both; }
.la-wand-playful:hover .la-wand-playful__fx-ear-2, .la-wand-playful.la-on .la-wand-playful__fx-ear-2 { animation: la-wand-playful-ear-2 1.15s both; }
@keyframes la-wand-playful-stick {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  18.3% { transform: rotate(-22deg); animation-timing-function: steps(1, end); }
  20.9% { transform: rotate(-22deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28.7% { transform: rotate(23deg); animation-timing-function: steps(1, end); }
  67% { transform: rotate(23deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.3% { transform: none; }
  100% { transform: none; }
}
@keyframes la-wand-playful-rays {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  16.5% { opacity: 1; transform: scale(.45); animation-timing-function: steps(1, end); }
  17% { opacity: 0; transform: scale(.45); animation-timing-function: steps(1, end); }
  73.9% { opacity: 1; transform: scale(.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  91.3% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-wand-playful-dot {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  28.7% { opacity: 0; animation-timing-function: steps(1, end); }
  73.9% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-wand-playful-rabbit {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  28.7% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  67.8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.9% { opacity: 1; transform: scale(.35); animation-timing-function: steps(1, end); }
  74.1% { opacity: 0; transform: scale(.35); }
  100% { opacity: 0; transform: scale(.35); }
}
@keyframes la-wand-playful-head {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  28.7% { opacity: 1; animation-timing-function: steps(1, end); }
  74.1% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-wand-playful-ear-1 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  28.7% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  45.2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  49.6% { opacity: 1; transform: rotate(-24deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  54.8% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  74.1% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-wand-playful-ear-2 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  28.7% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  53.9% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  58.3% { opacity: 1; transform: rotate(24deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  63.5% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  74.1% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-wand-playful .la-wand-playful__stick, .la-wand-playful .la-wand-playful__rays, .la-wand-playful .la-wand-playful__dot, .la-wand-playful .la-wand-playful__fx-rabbit, .la-wand-playful .la-wand-playful__fx-head, .la-wand-playful .la-wand-playful__fx-ear-1, .la-wand-playful .la-wand-playful__fx-ear-2 { animation: none !important; } }
`

export function WandPlayfulIcon({ size = 24, animate, className, ...props }: WandPlayfulIconProps) {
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
      className={`la-wand-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-wand-playful__rays">
        <path d="M15 4V2" />
        <path d="M15 16v-2" />
        <path d="M8 9h2" />
        <path d="M20 9h2" />
        <path d="M17.8 11.8 19 13" />
        <path d="M17.8 6.2 19 5" />
        <path d="M12.2 6.2 11 5" />
      </g>
      <path className="la-wand-playful__dot" d="M15 9h.01" />
      <path className="la-wand-playful__stick" d="m3 21 9-9" />
      <g className="la-wand-playful__fx-rabbit" fill="currentColor" stroke="none">
        <path className="la-wand-playful__fx-ear-1" d="M12.9 8C11.3 5.6 10.9 1 12.7.9C14.5.9 15.5 5 15.2 7.6z" />
        <path className="la-wand-playful__fx-ear-2" d="M18.1 8C19.7 5.6 20.1 1 18.3.9C16.5.9 15.5 5 15.8 7.6z" />
        <path className="la-wand-playful__fx-head" fillRule="evenodd" d="M15.5 6.3C18.1 6.3 20 8.1 20 10.6S18.1 14.6 15.5 14.6S11 13.1 11 10.6S12.9 6.3 15.5 6.3zM12.8 10a.95.95 0 1 0 1.9 0a.95.95 0 1 0-1.9 0zM16.3 10a.95.95 0 1 0 1.9 0a.95.95 0 1 0-1.9 0z" />
      </g>
    </svg>
  )
}

export default WandPlayfulIcon
