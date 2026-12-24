import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BalconyPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Juliet: the two doors swing open, she steps out to the railing, and hearts float up beside her, one on each side;
// then she goes back in and the doors close. The mullion is one Lucide path running down into the railing, so stand-
// ins play the doors.
const css = `
.la-balcony-playful .la-balcony-playful__fx-post, .la-balcony-playful .la-balcony-playful__fx-door-l, .la-balcony-playful .la-balcony-playful__fx-door-r, .la-balcony-playful .la-balcony-playful__fx-her, .la-balcony-playful .la-balcony-playful__fx-heart-r, .la-balcony-playful .la-balcony-playful__fx-heart-l { opacity: 0; }
.la-balcony-playful .la-balcony-playful__fx-her { transform-box: view-box; transform-origin: 12px 15px; }
.la-balcony-playful .la-balcony-playful__fx-heart-r { transform-box: fill-box; transform-origin: center; }
.la-balcony-playful .la-balcony-playful__fx-heart-l { transform-box: fill-box; transform-origin: center; }
.la-balcony-playful:hover .la-balcony-playful__mullion, .la-balcony-playful.la-on .la-balcony-playful__mullion { animation: la-balcony-playful-mullion 1250ms both; }
.la-balcony-playful:hover .la-balcony-playful__fx-post, .la-balcony-playful.la-on .la-balcony-playful__fx-post { animation: la-balcony-playful-fx-post 1250ms both; }
.la-balcony-playful:hover .la-balcony-playful__fx-door-l, .la-balcony-playful.la-on .la-balcony-playful__fx-door-l { animation: la-balcony-playful-fx-door-l 1250ms both; }
.la-balcony-playful:hover .la-balcony-playful__fx-door-r, .la-balcony-playful.la-on .la-balcony-playful__fx-door-r { animation: la-balcony-playful-fx-door-r 1250ms both; }
.la-balcony-playful:hover .la-balcony-playful__fx-her, .la-balcony-playful.la-on .la-balcony-playful__fx-her { animation: la-balcony-playful-fx-her 1250ms both; }
.la-balcony-playful:hover .la-balcony-playful__fx-heart-r, .la-balcony-playful.la-on .la-balcony-playful__fx-heart-r { animation: la-balcony-playful-fx-heart-r 1250ms both; }
.la-balcony-playful:hover .la-balcony-playful__fx-heart-l, .la-balcony-playful.la-on .la-balcony-playful__fx-heart-l { animation: la-balcony-playful-fx-heart-l 1250ms both; }
@keyframes la-balcony-playful-mullion {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3.2% { opacity: 0; animation-timing-function: steps(1, end); }
  95.2% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-balcony-playful-fx-post {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.2% { opacity: 1; animation-timing-function: steps(1, end); }
  95.2% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-balcony-playful-fx-door-l {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3.2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.2% { opacity: 1; transform: translate(-6px, 0); animation-timing-function: steps(1, end); }
  81.6% { opacity: 1; transform: translate(-6px, 0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.2% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  95.28% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-balcony-playful-fx-door-r {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3.2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.2% { opacity: 1; transform: translate(6px, 0); animation-timing-function: steps(1, end); }
  81.6% { opacity: 1; transform: translate(6px, 0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.2% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  95.28% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-balcony-playful-fx-her {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  13.6% { opacity: 1; transform: translate(0, 3px) scale(0.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  71.2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.2% { opacity: 1; transform: translate(0, 3px) scale(0.6); animation-timing-function: steps(1, end); }
  83.28% { opacity: 0; transform: translate(0, 3px) scale(0.6); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0, 3px) scale(0.6); }
}
@keyframes la-balcony-playful-fx-heart-r {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  33.6% { opacity: 1; transform: translate(0, 2.5px) scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.8% { opacity: 1; transform: none; animation-timing-function: linear; }
  60.8% { opacity: 1; transform: translate(0, -0.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68.8% { opacity: 1; transform: translate(0, -1.5px) scale(0.3); animation-timing-function: steps(1, end); }
  68.88% { opacity: 0; transform: translate(0, -1.5px) scale(0.3); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0, -1.5px) scale(0.3); }
}
@keyframes la-balcony-playful-fx-heart-l {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  44.8% { opacity: 1; transform: translate(0, 2.5px) scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56% { opacity: 1; transform: none; animation-timing-function: linear; }
  68.8% { opacity: 1; transform: translate(0, -0.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.8% { opacity: 1; transform: translate(0, -1.5px) scale(0.3); animation-timing-function: steps(1, end); }
  76.88% { opacity: 0; transform: translate(0, -1.5px) scale(0.3); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0, -1.5px) scale(0.3); }
}
@media (prefers-reduced-motion: reduce) { .la-balcony-playful .la-balcony-playful__mullion, .la-balcony-playful .la-balcony-playful__fx-post, .la-balcony-playful .la-balcony-playful__fx-door-l, .la-balcony-playful .la-balcony-playful__fx-door-r, .la-balcony-playful .la-balcony-playful__fx-her, .la-balcony-playful .la-balcony-playful__fx-heart-r, .la-balcony-playful .la-balcony-playful__fx-heart-l { animation: none !important; } }
`

export function BalconyPlayfulIcon({ size = 24, animate, className, ...props }: BalconyPlayfulIconProps) {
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
      className={`la-balcony-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`la-balcony-playful-behind-${id}`}><rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" /><path className="la-balcony-playful__fx-her" fill="#000" stroke="#000" strokeWidth={2.6} d="M12 4.8a2.5 2.5 0 0 1 1.5 4.5v1.3c1.7.3 2.8 1.5 2.8 3.2V18H7.7v-4.2c0-1.7 1.1-2.9 2.8-3.2V9.3A2.5 2.5 0 0 1 12 4.8z" /></mask>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`la-balcony-playful-floor-${id}`}><rect x="7" y="-12" width="10" height="27" fill="#fff" stroke="none" /></mask>
      </defs>
      <path className="la-balcony-playful__mullion" d="M12 8v14" />
      <g mask={`url(#la-balcony-playful-behind-${id})`}>
        <path d="M18 15V8A6 6 0 0 0 6 8h12" />
      </g>
      <path d="M20 15v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5" />
      <path d="M6 8v7" />
      <path d="M8 15v7" />
      <path d="M16 15v7" />
      <path d="M3 15h18" />
      {/* the mullion split into the two door edges and the baluster under them */}
      <path className="la-balcony-playful__fx-post" d="M12 15v7" />
      <path className="la-balcony-playful__fx-door-l" d="M12 8v7" />
      <path className="la-balcony-playful__fx-door-r" d="M12 8v7" />
      <g mask={`url(#la-balcony-playful-floor-${id})`}><path className="la-balcony-playful__fx-her" fill="currentColor" stroke="none" d="M12 4.8a2.5 2.5 0 0 1 1.5 4.5v1.3c1.7.3 2.8 1.5 2.8 3.2V18H7.7v-4.2c0-1.7 1.1-2.9 2.8-3.2V9.3A2.5 2.5 0 0 1 12 4.8z" /></g>
      <path className="la-balcony-playful__fx-heart-r" fill="currentColor" stroke="none" d="M21 7.2c-1.7-1.2-2.4-2-2.4-3a1.3 1.3 0 0 1 2.4-.7 1.3 1.3 0 0 1 2.4.7c0 1-.7 1.8-2.4 3z" />
      <path className="la-balcony-playful__fx-heart-l" fill="currentColor" stroke="none" d="M3 7.2c-1.7-1.2-2.4-2-2.4-3a1.3 1.3 0 0 1 2.4-.7 1.3 1.3 0 0 1 2.4.7c0 1-.7 1.8-2.4 3z" />
    </svg>
  )
}

export default BalconyPlayfulIcon
