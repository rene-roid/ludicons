import { useId, type SVGProps } from 'react'

export interface CinemaPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Horror night: play is pressed, the lights go out and two people settle into the seats; two evil eyes open in the
// dark with a jagged grin, and they both shoot up out of their seats with fright, then duck down behind them.
const css = `
.la-cinema-playful .la-cinema-playful__fx-dark, .la-cinema-playful .la-cinema-playful__fx-viewer-l, .la-cinema-playful .la-cinema-playful__fx-viewer-r { opacity: 0; }
.la-cinema-playful .la-cinema-playful__play { transform-box: view-box; transform-origin: 12px 9px; }
.la-cinema-playful .la-cinema-playful__eyes, .la-cinema-playful .la-cinema-playful__grin { transform-box: fill-box; transform-origin: center; }
.la-cinema-playful .la-cinema-playful__monster { transform-box: view-box; transform-origin: 12px 9px; }
.la-cinema-playful:hover .la-cinema-playful__play, .la-cinema-playful.la-on .la-cinema-playful__play { animation: la-cinema-playful-play 1.2s both; }
.la-cinema-playful:hover .la-cinema-playful__fx-dark, .la-cinema-playful.la-on .la-cinema-playful__fx-dark { animation: la-cinema-playful-fx-dark 1.2s both; }
.la-cinema-playful:hover .la-cinema-playful__eyes, .la-cinema-playful.la-on .la-cinema-playful__eyes { animation: la-cinema-playful-eyes 1.2s both; }
.la-cinema-playful:hover .la-cinema-playful__grin, .la-cinema-playful.la-on .la-cinema-playful__grin { animation: la-cinema-playful-grin 1.2s both; }
.la-cinema-playful:hover .la-cinema-playful__fx-viewer-l, .la-cinema-playful.la-on .la-cinema-playful__fx-viewer-l { animation: la-cinema-playful-fx-viewer-l 1.2s both; }
.la-cinema-playful:hover .la-cinema-playful__fx-viewer-r, .la-cinema-playful.la-on .la-cinema-playful__fx-viewer-r { animation: la-cinema-playful-fx-viewer-r 1.2s both; }
@keyframes la-cinema-playful-play {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.5% { opacity: 1; transform: scale(.75); animation-timing-function: steps(1, end); }
  10.83% { opacity: 0; transform: scale(.75); animation-timing-function: steps(1, end); }
  83.33% { opacity: 1; transform: scale(.75); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94.17% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-cinema-playful-fx-dark {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.83% { opacity: 1; animation-timing-function: steps(1, end); }
  83.33% { opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  95%, 100% { opacity: 0; }
}
@keyframes la-cinema-playful-eyes {
  0% { transform: scale(1, .05); opacity: 0; animation-timing-function: steps(1, end); }
  27.5% { transform: scale(1, .05); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35% { transform: none; opacity: 1; }
  100% { transform: none; opacity: 1; }
}
@keyframes la-cinema-playful-grin {
  0% { transform: scale(.3); opacity: 0; animation-timing-function: steps(1, end); }
  37.5% { transform: scale(.3); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45% { transform: none; opacity: 1; }
  100% { transform: none; opacity: 1; }
}
@keyframes la-cinema-playful-fx-viewer-l {
  0% { opacity: 0; transform: translateY(5px); animation-timing-function: steps(1, end); }
  10% { opacity: 1; transform: translateY(5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.5% { opacity: 1; transform: translateY(.4px); animation-timing-function: linear; }
  39.17% { opacity: 1; transform: translateY(.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.67% { opacity: 1; transform: translateY(-5px); animation-timing-function: linear; }
  51.67% { opacity: 1; transform: translateY(-5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61.67% { opacity: 1; transform: translateY(2.2px); animation-timing-function: linear; }
  75% { opacity: 1; transform: translateY(2.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85% { opacity: 1; transform: translateY(5px); animation-timing-function: steps(1, end); }
  85.83% { opacity: 0; transform: translateY(5px); }
  100% { opacity: 0; transform: translateY(5px); }
}
@keyframes la-cinema-playful-fx-viewer-r {
  0% { opacity: 0; transform: translateY(5px); animation-timing-function: steps(1, end); }
  12.5% { opacity: 1; transform: translateY(5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25% { opacity: 1; transform: translateY(.4px); animation-timing-function: linear; }
  41.67% { opacity: 1; transform: translateY(.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.17% { opacity: 1; transform: translateY(-5px); animation-timing-function: linear; }
  54.17% { opacity: 1; transform: translateY(-5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64.17% { opacity: 1; transform: translateY(2.2px); animation-timing-function: linear; }
  77.5% { opacity: 1; transform: translateY(2.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.5% { opacity: 1; transform: translateY(5px); animation-timing-function: steps(1, end); }
  88.33% { opacity: 0; transform: translateY(5px); }
  100% { opacity: 0; transform: translateY(5px); }
}
@media (prefers-reduced-motion: reduce) { .la-cinema-playful .la-cinema-playful__play, .la-cinema-playful .la-cinema-playful__fx-dark, .la-cinema-playful .la-cinema-playful__eyes, .la-cinema-playful .la-cinema-playful__grin, .la-cinema-playful .la-cinema-playful__fx-viewer-l, .la-cinema-playful .la-cinema-playful__fx-viewer-r { animation: none !important; } }
`

export function CinemaPlayfulIcon({ size = 24, animate, className, ...props }: CinemaPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-cinema-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-cinema-playful-front-${uid}`} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="#fff" stroke="none" />
          <path className="la-cinema-playful__fx-viewer-l" d="M3.9 17a2.1 2.1 0 1 0 4.2 0a2.1 2.1 0 1 0-4.2 0zM3 27v-4.6a3 3 0 0 1 6 0V27z" fill="#000" stroke="#000" strokeWidth={2.4} />
          <path className="la-cinema-playful__fx-viewer-r" d="M15.9 17a2.1 2.1 0 1 0 4.2 0a2.1 2.1 0 1 0-4.2 0zM15 27v-4.6a3 3 0 0 1 6 0V27z" fill="#000" stroke="#000" strokeWidth={2.4} />
        </mask>
        <mask id={`la-cinema-playful-face-${uid}`} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="#fff" stroke="none" />
          <g className="la-cinema-playful__monster">
            <path className="la-cinema-playful__eyes" d="M5.6 4.6l5.2 2.6c-.2 1.8-1.5 2.6-2.8 2.3-1.5-.4-2.4-2.3-2.4-4.9zM18.4 4.6l-5.2 2.6c.2 1.8 1.5 2.6 2.8 2.3 1.5-.4 2.4-2.3 2.4-4.9z" fill="#000" stroke="none" />
            <path className="la-cinema-playful__grin" d="M7.4 11.4l1.6 2 1.5-1.6 1.5 1.8 1.5-1.8 1.5 1.6 1.6-2" stroke="#000" strokeWidth={1.4} />
          </g>
        </mask>
        <clipPath id={`la-cinema-playful-seats-${uid}`}><path d="M-1-6h26v24.6H-1z" /></clipPath>
      </defs>
      <path d="M14 22a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2" />
      <path d="M2 22a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2" />
      <g mask={`url(#la-cinema-playful-front-${uid})`}>
        <rect x="2" y="2" width="20" height="14" rx="2" />
        <path className="la-cinema-playful__play" d="M15.03 8.44a.65.65 0 0 1 0 1.12l-4.06 2.35a.64.64 0 0 1-.97-.56v-4.7a.647.647 0 0 1 .96-.56z" />
        <g mask={`url(#la-cinema-playful-face-${uid})`}>
          <rect className="la-cinema-playful__fx-dark" x="2" y="2" width="20" height="14" rx="2" fill="currentColor" />
        </g>
      </g>
      <g clipPath={`url(#la-cinema-playful-seats-${uid})`} fill="currentColor" stroke="none">
        <path className="la-cinema-playful__fx-viewer-l" d="M3.9 17a2.1 2.1 0 1 0 4.2 0a2.1 2.1 0 1 0-4.2 0zM3 27v-4.6a3 3 0 0 1 6 0V27z" />
        <path className="la-cinema-playful__fx-viewer-r" d="M15.9 17a2.1 2.1 0 1 0 4.2 0a2.1 2.1 0 1 0-4.2 0zM15 27v-4.6a3 3 0 0 1 6 0V27z" />
      </g>
    </svg>
  )
}

export default CinemaPlayfulIcon
