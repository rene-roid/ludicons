import { useId, type SVGProps } from 'react'

export interface WormIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The worm in the apple: an apple lands over the worm so only its two ends stick out, and it eats its way free, bite after
// bite, feelers twitching at each, until there is nothing left but the worm.
const css = `
.la-worm .la-worm__fx-apple, .la-worm .la-worm__fx-shade { opacity: 0; }
.la-worm .la-worm__fx-apple { transform-box: view-box; transform-origin: 11px 12px; }
.la-worm .la-worm__fx-leaf { opacity: 0; transform-box: view-box; transform-origin: 11px 12px; }
.la-worm .la-worm__feeler-1 { transform-box: view-box; transform-origin: 17.5px 15px; }
.la-worm .la-worm__feeler-2 { transform-box: view-box; transform-origin: 19.63px 18.81px; }
.la-worm:hover .la-worm__fx-apple, .la-worm.la-on .la-worm__fx-apple { animation: la-worm-fx-apple 1.25s both; }
.la-worm:hover .la-worm__fx-leaf, .la-worm.la-on .la-worm__fx-leaf { animation: la-worm-fx-leaf 1.25s both; }
.la-worm:hover .la-worm__fx-shade, .la-worm.la-on .la-worm__fx-shade { animation: la-worm-fx-shade 1.25s both; }
.la-worm:hover .la-worm__front, .la-worm.la-on .la-worm__front { animation: la-worm-front 1.25s both; }
.la-worm:hover .la-worm__clear, .la-worm.la-on .la-worm__clear { animation: la-worm-clear 1.25s both; }
.la-worm:hover .la-worm__feeler-1, .la-worm.la-on .la-worm__feeler-1 { animation: la-worm-feeler-1 1.25s both; }
.la-worm:hover .la-worm__feeler-2, .la-worm.la-on .la-worm__feeler-2 { animation: la-worm-feeler-2 1.25s both; }
@keyframes la-worm-fx-apple {
  0% { opacity: 0; transform: scale(.6); animation-timing-function: steps(1, end); }
  5% { opacity: 1; transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14%, 59.9% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  60%, 100% { opacity: 0; transform: none; }
}
@keyframes la-worm-fx-leaf {
  0% { opacity: 0; transform: scale(.6); animation-timing-function: steps(1, end); }
  5% { opacity: 1; transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14%, 45.9% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  46%, 100% { opacity: 0; transform: none; }
}
@keyframes la-worm-fx-shade {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5% { opacity: 1; animation-timing-function: steps(1, end); }
  60%, 100% { opacity: 0; }
}
@keyframes la-worm-front {
  0%, 31.9% { transform: translate(9px, 9px); animation-timing-function: steps(1, end); }
  32% { transform: translate(2.4px, 2.4px); animation-timing-function: steps(1, end); }
  46% { transform: translate(-1.2px, -1.2px); animation-timing-function: steps(1, end); }
  60%, 100% { transform: none; }
}
@keyframes la-worm-clear {
  0%, 31.9% { transform: translate(9.9px, 9.9px); animation-timing-function: steps(1, end); }
  32% { transform: translate(3.3px, 3.3px); animation-timing-function: steps(1, end); }
  46% { transform: translate(-0.29999999999999993px, -0.29999999999999993px); animation-timing-function: steps(1, end); }
  60%, 100% { transform: none; }
}
@keyframes la-worm-feeler-1 {
  0%, 30% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41%, 43% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54%, 56% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67%, 69% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-worm-feeler-2 {
  0%, 30% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34% { transform: rotate(18deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41%, 43% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47% { transform: rotate(18deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54%, 56% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60% { transform: rotate(18deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67%, 69% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73% { transform: rotate(18deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-worm .la-worm__fx-apple, .la-worm .la-worm__fx-leaf, .la-worm .la-worm__fx-shade, .la-worm .la-worm__front, .la-worm .la-worm__clear, .la-worm .la-worm__feeler-1, .la-worm .la-worm__feeler-2 { animation: none !important; } }
`

export function WormIcon({ size = 24, animate, className, ...props }: WormIconProps) {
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
      className={`la-worm${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-worm-inside-${id}`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <g className="la-worm__fx-shade">
            <path transform="translate(11 12) rotate(34)" d="M0-4.4c1-.9 2.4-1.4 3.7-1.1 2.6.6 3.6 3.2 3 6-.6 3-2.5 5.9-4.6 5.9C1.3 6.4.7 6 0 6s-1.3.4-2.1.4c-2.1 0-4-2.9-4.6-5.9-.6-2.8.4-5.4 3-6C-2.4-5.8-1-5.3 0-4.4z" fill="#000" stroke="#000" strokeWidth={3.4} />
            <g className="la-worm__clear">
              <path d="M-1-24h30v48h-30v-15a2.7 2.7 0 0 1 0-5.4a2.7 2.7 0 0 1 0-5.4a2.7 2.7 0 0 1 0-5.4z" transform="translate(11 12) rotate(45)" fill="#fff" stroke="none" />
            </g>
          </g>
        </mask>
        <mask id={`la-worm-eaten-${id}`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <g className="la-worm__front">
              <path d="M-1-24h30v48h-30v-15a2.7 2.7 0 0 1 0-5.4a2.7 2.7 0 0 1 0-5.4a2.7 2.7 0 0 1 0-5.4z" transform="translate(11 12) rotate(45)" fill="#000" stroke="none" />
            </g>
        </mask>
      </defs>
      <g mask={`url(#la-worm-inside-${id})`}>
        <path className="la-worm__feeler-1" d="m19 12-1.5 3" />
        <path className="la-worm__feeler-2" d="M19.63 18.81 22 20" />
        <path d="M6.47 8.23a1.68 1.68 0 0 1 2.44 1.93l-.64 2.08a6.76 6.76 0 0 0 10.16 7.67l.42-.27a1 1 0 1 0-2.73-4.21l-.42.27a1.76 1.76 0 0 1-2.63-1.99l.64-2.08A6.66 6.66 0 0 0 3.94 3.9l-.7.4a1 1 0 1 0 2.55 4.34z" />
      </g>
      {/* the apple */}
      <g mask={`url(#la-worm-eaten-${id})`}>
        <g className="la-worm__fx-apple">
          <path className="la-worm__fx-apple-flesh" fill="currentColor" strokeWidth={1} transform="translate(11 12) rotate(34)" d="M0-4.4c1-.9 2.4-1.4 3.7-1.1 2.6.6 3.6 3.2 3 6-.6 3-2.5 5.9-4.6 5.9C1.3 6.4.7 6 0 6s-1.3.4-2.1.4c-2.1 0-4-2.9-4.6-5.9-.6-2.8.4-5.4 3-6C-2.4-5.8-1-5.3 0-4.4z" />
        </g>
      </g>
      <g className="la-worm__fx-leaf">
        <path className="la-worm__fx-leaf-stem" strokeWidth={1.6} transform="translate(11 12) rotate(34)" d="M0-4.5 .4-7.2" />
        <path className="la-worm__fx-leaf-blade" fill="currentColor" stroke="none" transform="translate(11 12) rotate(34)" d="M1.6-7c.5-2.2 2.4-3.2 4.8-2.8-.2 2.3-2 3.6-4.8 2.8z" />
      </g>
    </svg>
  )
}

export default WormIcon
