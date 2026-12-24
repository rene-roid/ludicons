import { type SVGProps, useId } from 'react'

export interface SquareUserPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pick an avatar: the person ducks out of the square picture and up pops a cat, ears and all, and blinks; it ducks
// too and up comes a robot, which blinks as well; then the person is back: no, just me.
const css = `
.la-square-user-playful .la-square-user-playful__fx-cat { opacity: 0; }
.la-square-user-playful .la-square-user-playful__fx-bot { opacity: 0; }
.la-square-user-playful .la-square-user-playful__cat-eyes { transform-box: view-box; transform-origin: 12px 11.6px; }
.la-square-user-playful .la-square-user-playful__bot-eyes { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-user-playful:hover .la-square-user-playful__bust, .la-square-user-playful.la-on .la-square-user-playful__bust { animation: la-square-user-playful-bust 1.35s both; }
.la-square-user-playful:hover .la-square-user-playful__fx-cat, .la-square-user-playful.la-on .la-square-user-playful__fx-cat { animation: la-square-user-playful-cat-show 1.35s both, la-square-user-playful-cat 1.35s both; }
.la-square-user-playful:hover .la-square-user-playful__fx-bot, .la-square-user-playful.la-on .la-square-user-playful__fx-bot { animation: la-square-user-playful-bot-show 1.35s both, la-square-user-playful-bot 1.35s both; }
.la-square-user-playful:hover .la-square-user-playful__cat-eyes, .la-square-user-playful.la-on .la-square-user-playful__cat-eyes { animation: la-square-user-playful-cat-eyes-blink 1.35s both; }
.la-square-user-playful:hover .la-square-user-playful__bot-eyes, .la-square-user-playful.la-on .la-square-user-playful__bot-eyes { animation: la-square-user-playful-bot-eyes-blink 1.35s both; }
@keyframes la-square-user-playful-bust {
  0% { transform: none; animation-timing-function: linear; }
  1.48% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  8.89% { transform: translate(0px, 17px); animation-timing-function: linear; }
  68.89% { transform: translate(0px, 17px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-square-user-playful-cat-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.15% { opacity: 1; animation-timing-function: steps(1, end); }
  37.78%, 100% { opacity: 0; }
}
@keyframes la-square-user-playful-bot-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  37.78% { opacity: 1; animation-timing-function: steps(1, end); }
  69.63%, 100% { opacity: 0; }
}
@keyframes la-square-user-playful-cat {
  0% { transform: translate(0px, 17px); animation-timing-function: linear; }
  8.52% { transform: translate(0px, 17px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.63% { transform: none; animation-timing-function: linear; }
  29.63% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  37.04%, 100% { transform: translate(0px, 17px); }
}
@keyframes la-square-user-playful-bot {
  0% { transform: translate(0px, 17px); animation-timing-function: linear; }
  38.15% { transform: translate(0px, 17px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.26% { transform: none; animation-timing-function: linear; }
  61.11% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  68.52%, 100% { transform: translate(0px, 17px); }
}
@keyframes la-square-user-playful-cat-eyes-blink {
  0% { transform: none; animation-timing-function: linear; }
  22.22% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.56% { transform: scaleY(.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.89%, 100% { transform: none; }
}
@keyframes la-square-user-playful-bot-eyes-blink {
  0% { transform: none; animation-timing-function: linear; }
  51.85% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.19% { transform: scaleY(.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58.52%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-user-playful .la-square-user-playful__bust, .la-square-user-playful .la-square-user-playful__fx-cat, .la-square-user-playful .la-square-user-playful__fx-bot, .la-square-user-playful .la-square-user-playful__cat-eyes, .la-square-user-playful .la-square-user-playful__bot-eyes { animation: none !important; } }
`

export function SquareUserPlayfulIcon({ size = 24, animate, className, ...props }: SquareUserPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-square-user-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-square-user-playful-window-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect width="18" height="18" x="3" y="3" rx="2" fill="#fff" stroke="none" />
        </mask>
        <mask id={`la-square-user-playful-cat-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <path className="la-square-user-playful__cat-eyes" stroke="#000" strokeWidth={2.2} d="M9.3 11.3v.6M14.7 11.3v.6" />
          <path stroke="#000" strokeWidth={1.4} d="M10.7 15q.65.7 1.3 0 .65.7 1.3 0" />
        </mask>
        <mask id={`la-square-user-playful-bot-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <path className="la-square-user-playful__bot-eyes" stroke="#000" strokeWidth={2.4} strokeLinecap="butt" d="M9.4 10.8v2.4M14.6 10.8v2.4" />
          <path stroke="#000" strokeWidth={1.4} strokeLinecap="butt" d="M9.3 15.8h5.4" />
        </mask>
      </defs>
      <g mask={`url(#la-square-user-playful-window-${uid})`}>
        <g className="la-square-user-playful__bust">
          <path d="M7 21v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" />
          <circle cx="12" cy="10" r="3" />
        </g>
        <g className="la-square-user-playful__fx-cat">
          <path className="la-square-user-playful__fx-cat-head" mask={`url(#la-square-user-playful-cat-${uid})`} fill="currentColor" stroke="none" d="M6.6 9.6C5.9 7.3 6.2 5 7.2 4.8c1.1-.2 2.3 1.2 3 2.2a8 8 0 0 1 3.6 0c.7-1 1.9-2.4 3-2.2 1 .2 1.3 2.5.6 4.8.5.9.8 1.9.8 2.9 0 3.4-2.7 5.7-6.2 5.7s-6.2-2.3-6.2-5.7c0-1 .3-2 .8-2.9z" />
        </g>
        <g transform="translate(0 .8)">
          <g className="la-square-user-playful__fx-bot">
          <path className="la-square-user-playful__fx-bot-head" mask={`url(#la-square-user-playful-bot-${uid})`} fill="currentColor" stroke="none" d="M7.8 8.2h8.4a1.6 1.6 0 0 1 1.6 1.6v6.8a1.6 1.6 0 0 1-1.6 1.6H7.8a1.6 1.6 0 0 1-1.6-1.6V9.8a1.6 1.6 0 0 1 1.6-1.6z" />
          <path className="la-square-user-playful__fx-bot-aerial" strokeWidth={1.4} d="M12 8.5V6" />
          <circle className="la-square-user-playful__fx-bot-bulb" cx="12" cy="5" r="1.2" fill="currentColor" stroke="none" />
          </g>
        </g>
      </g>
      <rect width="18" height="18" x="3" y="3" rx="2" />
    </svg>
  )
}

export default SquareUserPlayfulIcon
