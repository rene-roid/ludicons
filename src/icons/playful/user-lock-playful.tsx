import { type SVGProps, useId } from 'react'

export interface UserLockPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Locked in: the padlock springs open, swells up and claps shut over the whole person, who ducks down behind
// it and peers out through the shackle, left and right; then it lets go, shrinks back into its corner and snaps shut.
const css = `
.la-user-lock-playful .la-user-lock-playful__fx-eyes { opacity: 0; }
.la-user-lock-playful .la-user-lock-playful__lock { transform-box: view-box; transform-origin: 21px 21px; }
.la-user-lock-playful .la-user-lock-playful__person { transform-box: view-box; transform-origin: 10px 7px; }
.la-user-lock-playful .la-user-lock-playful__fx-big { opacity: 0; transform-box: view-box; transform-origin: 21px 21px; }
.la-user-lock-playful:hover .la-user-lock-playful__shackle, .la-user-lock-playful.la-on .la-user-lock-playful__shackle { animation: la-user-lock-playful-shackle 1.25s both; }
.la-user-lock-playful:hover .la-user-lock-playful__lock, .la-user-lock-playful.la-on .la-user-lock-playful__lock { animation: la-user-lock-playful-lock 1.25s both; }
.la-user-lock-playful:hover .la-user-lock-playful__fx-big, .la-user-lock-playful.la-on .la-user-lock-playful__fx-big { animation: la-user-lock-playful-big 1.25s both; }
.la-user-lock-playful:hover .la-user-lock-playful__fx-eyes, .la-user-lock-playful.la-on .la-user-lock-playful__fx-eyes { animation: la-user-lock-playful-peer 1.25s both; }
.la-user-lock-playful:hover .la-user-lock-playful__person, .la-user-lock-playful.la-on .la-user-lock-playful__person { animation: la-user-lock-playful-duck 1.25s both; }
.la-user-lock-playful:hover .la-user-lock-playful__body, .la-user-lock-playful.la-on .la-user-lock-playful__body { animation: la-user-lock-playful-body 1.25s steps(1, end) both; }
@keyframes la-user-lock-playful-shackle {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10.4% { transform: translateY(-2.5px); }
  80.8% { transform: translateY(-2.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87.2% { transform: none; }
  100% { transform: none; }
}
@keyframes la-user-lock-playful-lock {
  0% { opacity: 1; transform: none; }
  10.4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  19.2% { opacity: 1; transform: scale(1.5); }
  19.28% { opacity: 0; transform: scale(1.5); }
  68.72% { opacity: 0; transform: scale(1.5); }
  68.8% { opacity: 1; transform: scale(1.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-user-lock-playful-big {
  0% { opacity: 0; transform: scale(.75); }
  19.12% { opacity: 0; transform: scale(.75); }
  19.2% { opacity: 1; transform: scale(.75); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.6% { opacity: 1; transform: none; }
  63.2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68.8% { opacity: 1; transform: scale(.75); }
  68.88% { opacity: 0; transform: scale(.75); }
  100% { opacity: 0; transform: scale(.75); }
}
@keyframes la-user-lock-playful-duck {
  0%, 12% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  24% { opacity: 1; transform: translate(2px, 9.5px) scale(.8); animation-timing-function: steps(1, start); }
  24.08%, 65.52% { opacity: 0; transform: translate(2px, 9.5px) scale(.8); animation-timing-function: steps(1, end); }
  65.6% { opacity: 1; transform: translate(2px, 9.5px) scale(.8); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  81.6%, 100% { opacity: 1; transform: none; }
}
@keyframes la-user-lock-playful-peer {
  0%, 29.6% { opacity: 1; transform: translateY(7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.2%, 37.6% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.6%, 47.2% { opacity: 1; transform: translateX(-1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.2%, 57.6% { opacity: 1; transform: translateX(1.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62.4%, 100% { opacity: 1; transform: translate(1.6px, 7px); }
}
@keyframes la-user-lock-playful-body {
  0% { opacity: 1; }
  21.6% { opacity: 0; }
  68% { opacity: 1; }
  100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-user-lock-playful .la-user-lock-playful__fx-eyes, .la-user-lock-playful .la-user-lock-playful__shackle, .la-user-lock-playful .la-user-lock-playful__lock, .la-user-lock-playful .la-user-lock-playful__fx-big, .la-user-lock-playful .la-user-lock-playful__person, .la-user-lock-playful .la-user-lock-playful__body { animation: none !important; } }
`

export function UserLockPlayfulIcon({ size = 24, animate, className, ...props }: UserLockPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const overId = `la-user-lock-playful-over-${uid}`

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
      className={`la-user-lock-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={overId}>
          <rect x="0" y="0" width="24" height="11.5" />
        </clipPath>
      </defs>
      <path className="la-user-lock-playful__body" d="M9.5 15H7a4 4 0 0 0-4 4v2" />
      <circle className="la-user-lock-playful__person" cx="10" cy="7" r="4" />
      <g className="la-user-lock-playful__lock">
        <path className="la-user-lock-playful__shackle" d="M19 16v-2a2 2 0 0 0-4 0v2" />
        <rect x="13" y="16" width="8" height="5" rx=".899" />
      </g>
      <g className="la-user-lock-playful__fx-big">
        <path className="la-user-lock-playful__fx-big-shackle" d="M5.5 12V8.5a6.5 6.5 0 0 1 13 0V12" />
        <g clipPath={`url(#${overId})`}>
          <path className="la-user-lock-playful__fx-eyes" strokeWidth={2.2} d="M10 7.7v.8M14 7.7v.8" />
        </g>
        <path className="la-user-lock-playful__fx-big-case" fill="currentColor" fillRule="evenodd" stroke="none" d="M4 11h16a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zM12 13.5a1.8 1.8 0 0 0-1 3.3V19a1 1 0 0 0 2 0v-2.2a1.8 1.8 0 0 0-1-3.3z" />
      </g>
    </svg>
  )
}

export default UserLockPlayfulIcon
