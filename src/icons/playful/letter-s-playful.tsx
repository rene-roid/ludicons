import { type SVGProps, useId } from 'react'

export interface LetterSPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// S is for snake: the letter grows a head with an eye, draws it back along its own curves as an egg turns up in front
// of it, then strikes and swallows it whole; and the lump travels all the way down the S, round both bends, to the tip
// of the tail. Then it is a letter again.
const css = `
.la-letter-s-playful .la-letter-s-playful__fx-snake, .la-letter-s-playful .la-letter-s-playful__fx-head, .la-letter-s-playful .la-letter-s-playful__fx-egg, .la-letter-s-playful .la-letter-s-playful__fx-lump { opacity: 0; }
.la-letter-s-playful .la-letter-s-playful__fx-head { transform-box: view-box; transform-origin: 17px 4px; }
.la-letter-s-playful .la-letter-s-playful__fx-egg { transform-box: fill-box; transform-origin: center; }
.la-letter-s-playful:hover .la-letter-s-playful__letter, .la-letter-s-playful.la-on .la-letter-s-playful__letter { animation: la-letter-s-playful-letter 1.25s both; }
.la-letter-s-playful:hover .la-letter-s-playful__fx-snake, .la-letter-s-playful.la-on .la-letter-s-playful__fx-snake { animation: la-letter-s-playful-show-snake 1.25s both; }
.la-letter-s-playful:hover .la-letter-s-playful__strike, .la-letter-s-playful.la-on .la-letter-s-playful__strike { animation: la-letter-s-playful-strike 1.25s both; }
.la-letter-s-playful:hover .la-letter-s-playful__fx-head, .la-letter-s-playful.la-on .la-letter-s-playful__fx-head { animation: la-letter-s-playful-show-head 1.25s both; }
.la-letter-s-playful:hover .la-letter-s-playful__fx-egg, .la-letter-s-playful.la-on .la-letter-s-playful__fx-egg { animation: la-letter-s-playful-show-egg 1.25s both; }
.la-letter-s-playful:hover .la-letter-s-playful__fx-lump, .la-letter-s-playful.la-on .la-letter-s-playful__fx-lump { animation: la-letter-s-playful-show-lump 1.25s both; }
@keyframes la-letter-s-playful-letter {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.6% { opacity: 0; animation-timing-function: steps(1, end); }
  99.2%, 100% { opacity: 1; }
}
@keyframes la-letter-s-playful-show-snake {
  0% { opacity: 0; stroke-dasharray: 44.13 70; stroke-dashoffset: -5; animation-timing-function: steps(1, end); }
  1.6% { opacity: 1; stroke-dasharray: 44.13 70; stroke-dashoffset: -5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.2% { opacity: 1; stroke-dasharray: 44.13 70; stroke-dashoffset: -5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.8%, 25.6% { opacity: 1; stroke-dasharray: 44.13 70; stroke-dashoffset: -10.6; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32%, 72% { opacity: 1; stroke-dasharray: 44.13 70; stroke-dashoffset: -3.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88% { opacity: 1; stroke-dasharray: 44.13 70; stroke-dashoffset: -5; animation-timing-function: steps(1, end); }
  99.2%, 100% { opacity: 0; stroke-dasharray: 44.13 70; stroke-dashoffset: -5; }
}
@keyframes la-letter-s-playful-strike {
  0%, 7.2% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.8%, 25.6% { transform: translateX(-5.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32%, 72% { transform: translateX(1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-letter-s-playful-show-head {
  0% { opacity: 0; transform: scale(.35); animation-timing-function: steps(1, end); }
  1.6% { opacity: 1; transform: scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12%, 80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { opacity: 1; transform: scale(.35); animation-timing-function: steps(1, end); }
  99.2%, 100% { opacity: 0; transform: scale(.35); }
}
@keyframes la-letter-s-playful-show-egg {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  11.2% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.2% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  30.8%, 100% { opacity: 0; transform: none; }
}
@keyframes la-letter-s-playful-show-lump {
  0% { opacity: 0; stroke-width: 6px; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  32.8% { opacity: 1; stroke-width: 6px; stroke-dashoffset: -.05; animation-timing-function: linear; }
  76.8% { opacity: 1; stroke-width: 6px; stroke-dashoffset: -.86; animation-timing-function: linear; }
  86.4% { opacity: 1; stroke-width: 2px; stroke-dashoffset: -.99; animation-timing-function: steps(1, end); }
  86.48%, 100% { opacity: 0; stroke-width: 2px; stroke-dashoffset: -.99; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-s-playful .la-letter-s-playful__letter, .la-letter-s-playful .la-letter-s-playful__fx-snake, .la-letter-s-playful .la-letter-s-playful__strike, .la-letter-s-playful .la-letter-s-playful__fx-head, .la-letter-s-playful .la-letter-s-playful__fx-egg, .la-letter-s-playful .la-letter-s-playful__fx-lump { animation: none !important; } }
`

export function LetterSPlayfulIcon({ size = 24, animate, className, ...props }: LetterSPlayfulIconProps) {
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
      className={`la-letter-s-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36" id={`la-letter-s-playful-eye-${uid}`}>
          <path fill="#fff" stroke="none" d="M-6-6h36v36H-6z" />
          <circle cx="17.8" cy="3.2" r=".9" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path className="la-letter-s-playful__letter" d="M17 4h-7a4 4 0 0 0 0 8h4a4 4 0 0 1 0 8H6" />
      <path className="la-letter-s-playful__fx-snake" d="M22 4H10a4 4 0 0 0 0 8h4a4 4 0 0 1 0 8H3" />
      <path className="la-letter-s-playful__fx-lump" pathLength={1} strokeDasharray=".001 2" d="M17 4h-7a4 4 0 0 0 0 8h4a4 4 0 0 1 0 8H6" />
      <path className="la-letter-s-playful__fx-egg" fill="currentColor" stroke="none" d="M18.6 4c0-1.3 1.2-2.1 2.3-2.1s2.1.9 2.1 2.1-1 2.1-2.1 2.1-2.3-.8-2.3-2.1z" />
      <g className="la-letter-s-playful__strike">
        <g mask={`url(#la-letter-s-playful-eye-${uid})`}><path className="la-letter-s-playful__fx-head" fill="currentColor" stroke="none" d="M13.4 4c0-1.7 1.9-2.7 4-2.7s3.7 1.2 3.7 2.7-1.6 2.7-3.7 2.7-4-1-4-2.7z" /></g>
      </g>
    </svg>
  )
}

export default LetterSPlayfulIcon
