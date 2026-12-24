import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BeachBallPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A seal's turn: the ball is tossed up and a seal pops up under it and catches it on the tip of its nose; it nudges
// the ball into the air twice, spinning, then tosses it back to you.
const css = `
.la-beach-ball-playful .la-beach-ball-playful__fx-seal { opacity: 0; }
.la-beach-ball-playful .la-beach-ball-playful__ball { transform-box: view-box; transform-origin: 12px 12px; }
.la-beach-ball-playful .la-beach-ball-playful__fx-seal { transform-box: view-box; transform-origin: 14px 22px; }
.la-beach-ball-playful:hover .la-beach-ball-playful__ball, .la-beach-ball-playful.la-on .la-beach-ball-playful__ball { animation: la-beach-ball-playful-ball 1250ms both; }
.la-beach-ball-playful:hover .la-beach-ball-playful__fx-seal, .la-beach-ball-playful.la-on .la-beach-ball-playful__fx-seal { animation: la-beach-ball-playful-fx-seal 1250ms both; }
@keyframes la-beach-ball-playful-ball {
  0% { transform: none; animation-timing-function: ease-out; }
  21.6% { transform: translate(-3px, -7.8px) rotate(120deg) scale(0.36); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28% { transform: translate(-3px, -5.9px) rotate(150deg) scale(0.36); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.8% { transform: translate(-3px, -7.8px) rotate(210deg) scale(0.36); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44.8% { transform: translate(-3px, -5.9px) rotate(270deg) scale(0.36); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.6% { transform: translate(-3px, -7.8px) rotate(330deg) scale(0.36); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65% { transform: translate(-3px, -5.9px) rotate(395deg) scale(0.36); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92% { transform: rotate(540deg); animation-timing-function: steps(1, end); }
  92.08% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-beach-ball-playful-fx-seal {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  11.2% { opacity: 1; transform: scale(0.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28% { opacity: 1; transform: translate(0, 0.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44.8% { opacity: 1; transform: translate(0, 0.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.96% { opacity: 1; transform: translate(0, .5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  81.6% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  81.68%, 100% { opacity: 0; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-beach-ball-playful .la-beach-ball-playful__ball, .la-beach-ball-playful .la-beach-ball-playful__fx-seal { animation: none !important; } }
`

export function BeachBallPlayfulIcon({ size = 24, animate, className, ...props }: BeachBallPlayfulIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-beach-ball-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`la-beach-ball-playful-eye-${id}`}><rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" /><circle cx="11.9" cy="13" r=".8" fill="#000" stroke="none" /></mask>
      </defs>
      <g className="la-beach-ball-playful__ball">
        <circle cx="12" cy="12" r="10" />
        <path d="M19.07 4.93A10 4 135 0 0 4.93 19.07 10 4 135 0 0 19.07 4.93" />
      </g>
      <g className="la-beach-ball-playful__fx-seal">
        <g mask={`url(#la-beach-ball-playful-eye-${id})`}><path className="la-beach-ball-playful__fx-seal-body" fill="currentColor" stroke="none" d="M8.6 11C10 9.9 12.6 9.7 13.9 11.5c1.3 1.8 1.7 3.5 3.5 5.3 1.3 1.3 2.7 1.9 4.3 1.3.9-.3 1.5.6 1 1.3-1.3 1.6-2.9 2.8-5.1 2.8H7.5c-1.3 0-1.4-1.5-.2-1.8 1.7-.4 2.8-1.3 2.8-2.8 0-1.4-.2-2.4-.5-3.6-.2-.7-.7-1-1.2-1.3-.7-.4-.5-1.3.2-1.7z" /></g>
      </g>
    </svg>
  )
}

export default BeachBallPlayfulIcon
