import { type SVGProps, useId } from 'react'

export interface PilcrowPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A funny bird: the mark fills up with ink, an eye opens in it and a beak pops out of the front, the two stems are its long thin legs; it blinks, runs like
// mad, stops, and is a pilcrow again.
// The legs are stand-ins with knees, computed so the feet stay on the ground line.
const css = `
.la-pilcrow-playful .la-pilcrow-playful__fx-legs, .la-pilcrow-playful .la-pilcrow-playful__fx-legs-a, .la-pilcrow-playful .la-pilcrow-playful__fx-legs-b { opacity: 0; }
.la-pilcrow-playful .la-pilcrow-playful__fx-ink { transform: scale(0); transform-box: view-box; transform-origin: 12px 8.5px; }
.la-pilcrow-playful .la-pilcrow-playful__fx-eye { transform: scale(0); transform-box: view-box; transform-origin: 9px 7.6px; }
.la-pilcrow-playful .la-pilcrow-playful__fx-beak { opacity: 0; transform-box: view-box; transform-origin: 5.6px 8.6px; }
.la-pilcrow-playful:hover .la-pilcrow-playful__stems, .la-pilcrow-playful.la-on .la-pilcrow-playful__stems { animation: la-pilcrow-playful-stems 1.45s both; }
.la-pilcrow-playful:hover .la-pilcrow-playful__fx-legs, .la-pilcrow-playful.la-on .la-pilcrow-playful__fx-legs { animation: la-pilcrow-playful-legs 1.45s both; }
.la-pilcrow-playful:hover .la-pilcrow-playful__fx-legs-a, .la-pilcrow-playful.la-on .la-pilcrow-playful__fx-legs-a { animation: la-pilcrow-playful-legs-a 1.45s linear both; }
.la-pilcrow-playful:hover .la-pilcrow-playful__fx-legs-b, .la-pilcrow-playful.la-on .la-pilcrow-playful__fx-legs-b { animation: la-pilcrow-playful-legs-b 1.45s linear both; }
.la-pilcrow-playful:hover .la-pilcrow-playful__bird, .la-pilcrow-playful.la-on .la-pilcrow-playful__bird { animation: la-pilcrow-playful-bird 1.45s both; }
.la-pilcrow-playful:hover .la-pilcrow-playful__fx-ink, .la-pilcrow-playful.la-on .la-pilcrow-playful__fx-ink { animation: la-pilcrow-playful-ink 1.45s both; }
.la-pilcrow-playful:hover .la-pilcrow-playful__fx-eye, .la-pilcrow-playful.la-on .la-pilcrow-playful__fx-eye { animation: la-pilcrow-playful-eye 1.45s both; }
.la-pilcrow-playful:hover .la-pilcrow-playful__fx-beak, .la-pilcrow-playful.la-on .la-pilcrow-playful__fx-beak { animation: la-pilcrow-playful-beak 1.45s both; }
@keyframes la-pilcrow-playful-stems {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  8.28% { opacity: 0; animation-timing-function: steps(1, end); }
  88.97%, 100% { opacity: 1; }
}
@keyframes la-pilcrow-playful-legs {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.28% { opacity: 1; animation-timing-function: steps(1, end); }
  88.97%, 100% { opacity: 0; }
}
@keyframes la-pilcrow-playful-legs-a {
  0%, 13.79% { opacity: 1; d: path('M13 13L13.8 16.5 13 20 13 20'); }
  16.55% { opacity: 1; d: path('M13 13L13.8 16.5 13 20 11.6 20'); }
  24.83% { opacity: 1; d: path('M13 13L13.8 16.5 13 20 11.3 20'); }
  27.59% { opacity: 1; d: path('M13 13L14.5 16.3 13.6 19.8 11.9 19.8'); }
  30.34% { opacity: 1; d: path('M13 13L15.7 15.4 15.2 19 13.5 19'); }
  34.48% { opacity: 1; d: path('M13 13L16.4 14.3 13.9 16.9 12.2 16.9'); }
  37.24% { opacity: 1; d: path('M13 13L15.3 15.8 12.3 17.8 10.6 17.8'); }
  40% { opacity: 1; d: path('M13 13L12.9 16.6 10.6 19.4 8.9 19.4'); }
  45.52% { opacity: 1; d: path('M13 13L13.8 16.5 13 20 11.3 20'); }
  51.03% { opacity: 1; d: path('M13 13L15.8 15.3 15.5 18.8 13.8 18.8'); }
  55.17% { opacity: 1; d: path('M13 13L16.4 14.3 13.9 16.9 12.2 16.9'); }
  56.55% { opacity: 1; d: path('M13 13L16.1 14.9 13.2 17 11.5 17'); }
  60.69% { opacity: 1; d: path('M13 13L12.9 16.6 10.6 19.4 8.9 19.4'); }
  66.21% { opacity: 1; d: path('M13 13L13.8 16.5 13 20 11.3 20'); }
  71.72% { opacity: 1; d: path('M13 13L15.8 15.3 15.5 18.8 13.8 18.8'); }
  75.86% { opacity: 1; d: path('M13 13L16.4 14.3 13.9 16.9 12.2 16.9'); }
  80% { opacity: 1; d: path('M13 13L14.3 16.4 12.3 19.4 10.7 19.4'); }
  82.76% { opacity: 1; d: path('M13 13L13.8 16.5 13 20 12.8 20'); }
  84.14%, 100% { opacity: 1; d: path('M13 13L13.8 16.5 13 20 13 20'); }
}
@keyframes la-pilcrow-playful-legs-b {
  0%, 13.79% { opacity: 1; d: path('M17 13L17.8 16.5 17 20 17 20'); }
  17.93% { opacity: 1; d: path('M17 13L17.8 16.5 17 20 15.4 20'); }
  24.83% { opacity: 1; d: path('M17 13L17.8 16.5 17 20 15.3 20'); }
  26.21% { opacity: 1; d: path('M17 13L18.6 16.2 16.9 19.4 15.2 19.4'); }
  27.59% { opacity: 1; d: path('M17 13L18.6 16.2 16.5 19.2 14.8 19.2'); }
  30.34% { opacity: 1; d: path('M17 13L16.7 16.6 14.8 19.7 13.1 19.7'); }
  35.86% { opacity: 1; d: path('M17 13L18.2 16.4 17.3 19.9 15.6 19.9'); }
  40% { opacity: 1; d: path('M17 13L19.6 15.5 19.4 19.1 17.7 19.1'); }
  45.52% { opacity: 1; d: path('M17 13L20.4 14.3 17.6 16.6 15.9 16.6'); }
  48.28% { opacity: 1; d: path('M17 13L18.8 16.1 15.9 18.2 14.2 18.2'); }
  51.03% { opacity: 1; d: path('M17 13L16.5 16.6 14.6 19.6 12.9 19.6'); }
  56.55% { opacity: 1; d: path('M17 13L18.2 16.4 17.3 19.9 15.6 19.9'); }
  60.69% { opacity: 1; d: path('M17 13L19.6 15.5 19.4 19.1 17.7 19.1'); }
  66.21% { opacity: 1; d: path('M17 13L20.4 14.3 17.6 16.6 15.9 16.6'); }
  68.97% { opacity: 1; d: path('M17 13L18.8 16.1 15.9 18.2 14.2 18.2'); }
  71.72% { opacity: 1; d: path('M17 13L16.5 16.6 14.6 19.6 12.9 19.6'); }
  78.62% { opacity: 1; d: path('M17 13L18.6 16.2 17.7 19.7 16 19.7'); }
  84.14%, 100% { opacity: 1; d: path('M17 13L17.8 16.5 17 20 17 20'); }
}
@keyframes la-pilcrow-playful-bird {
  0%, 24.83% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30% { transform: translateY(-1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.17% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.34% { transform: translateY(-1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45.52% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.69% { transform: translateY(-1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  55.86% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.03% { transform: translateY(-1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66.21% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71.38% { transform: translateY(-1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.55%, 100% { transform: none; }
}
@keyframes la-pilcrow-playful-ink {
  0%, 0.69% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.79%, 81.38% { transform: scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  92.41%, 100% { transform: scale(0); }
}
@keyframes la-pilcrow-playful-eye {
  0%, 11.72% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.31% { transform: scale(1); animation-timing-function: steps(1, end); }
  22.76% { transform: scaleY(.12); animation-timing-function: steps(1, end); }
  27.59% { transform: none; animation-timing-function: steps(1, end); }
  69.66% { transform: scaleY(.12); animation-timing-function: steps(1, end); }
  75.17% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82.76%, 100% { transform: scale(0); }
}
@keyframes la-pilcrow-playful-beak {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  13.79% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.38%, 75.86% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82.76% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  82.83%, 100% { opacity: 0; transform: scale(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-pilcrow-playful .la-pilcrow-playful__stems, .la-pilcrow-playful .la-pilcrow-playful__fx-legs, .la-pilcrow-playful .la-pilcrow-playful__fx-legs-a, .la-pilcrow-playful .la-pilcrow-playful__fx-legs-b, .la-pilcrow-playful .la-pilcrow-playful__bird, .la-pilcrow-playful .la-pilcrow-playful__fx-ink, .la-pilcrow-playful .la-pilcrow-playful__fx-eye, .la-pilcrow-playful .la-pilcrow-playful__fx-beak { animation: none !important; } }
`

export function PilcrowPlayfulIcon({ size = 24, animate, className, ...props }: PilcrowPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const bodyId = `la-pilcrow-playful-body-${uid}`
  const faceId = `la-pilcrow-playful-face-${uid}`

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
      className={`la-pilcrow-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={bodyId}>
          <path d="M18 3H9.5a5.5 5.5 0 0 0 0 11H18z" />
        </clipPath>
        <mask id={faceId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <circle className="la-pilcrow-playful__fx-eye" cx="9" cy="7.6" r="1.4" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-pilcrow-playful__bird">
        <g clipPath={`url(#${bodyId})`}>
          <g mask={`url(#${faceId})`}>
            <circle className="la-pilcrow-playful__fx-ink" cx="12" cy="8.5" r="8.5" fill="currentColor" stroke="none" />
          </g>
        </g>
        <path d="M19 4H9.5a4.5 4.5 0 0 0 0 9H13" />
        <path className="la-pilcrow-playful__fx-beak" fill="currentColor" stroke="none" d="M5.9 6.2 1.9 8.3a.5.5 0 0 0 0 .9L5.9 10.9z" />
      </g>
      <g className="la-pilcrow-playful__stems">
        <path d="M13 4v16" />
        <path d="M17 4v16" />
      </g>
      <g className="la-pilcrow-playful__fx-legs">
        <path className="la-pilcrow-playful__fx-legs-a" d="M13 13L13.8 16.5 13 20 13 20" />
        <path className="la-pilcrow-playful__fx-legs-b" d="M17 13L17.8 16.5 17 20 17 20" />
      </g>
    </svg>
  )
}

export default PilcrowPlayfulIcon
