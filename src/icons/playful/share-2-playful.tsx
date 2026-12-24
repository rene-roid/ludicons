import { type SVGProps, useId } from 'react'

export interface Share2PlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Good news travels: the first one lights up beaming, sends a blob of it racing down each line, and the other two
// pop up beaming as it reaches them; all three smile, and it fades from the first to the last.
const css = `
.la-share-2-playful .la-share-2-playful__fx-blob-a, .la-share-2-playful .la-share-2-playful__fx-blob-b, .la-share-2-playful .la-share-2-playful__fx-smile-src, .la-share-2-playful .la-share-2-playful__fx-smile-a, .la-share-2-playful .la-share-2-playful__fx-smile-b { opacity: 0; }
.la-share-2-playful .la-share-2-playful__fx-a, .la-share-2-playful .la-share-2-playful__fx-b, .la-share-2-playful .la-share-2-playful__fx-src { transform: scale(0); }
.la-share-2-playful .la-share-2-playful__src, .la-share-2-playful .la-share-2-playful__fx-src { transform-box: view-box; transform-origin: 6px 12px; }
.la-share-2-playful .la-share-2-playful__a, .la-share-2-playful .la-share-2-playful__fx-a { transform-box: view-box; transform-origin: 18px 5px; }
.la-share-2-playful .la-share-2-playful__b, .la-share-2-playful .la-share-2-playful__fx-b { transform-box: view-box; transform-origin: 18px 19px; }
.la-share-2-playful:hover .la-share-2-playful__src, .la-share-2-playful.la-on .la-share-2-playful__src { animation: la-share-2-playful-src 1.15s both; }
.la-share-2-playful:hover .la-share-2-playful__fx-src, .la-share-2-playful.la-on .la-share-2-playful__fx-src { animation: la-share-2-playful-fill-src 1.15s both; }
.la-share-2-playful:hover .la-share-2-playful__fx-smile-src, .la-share-2-playful.la-on .la-share-2-playful__fx-smile-src { animation: la-share-2-playful-smile-src 1.15s both; }
.la-share-2-playful:hover .la-share-2-playful__a, .la-share-2-playful.la-on .la-share-2-playful__a { animation: la-share-2-playful-pop-a 1.15s both; }
.la-share-2-playful:hover .la-share-2-playful__fx-a, .la-share-2-playful.la-on .la-share-2-playful__fx-a { animation: la-share-2-playful-fill-a 1.15s both; }
.la-share-2-playful:hover .la-share-2-playful__fx-blob-a, .la-share-2-playful.la-on .la-share-2-playful__fx-blob-a { animation: la-share-2-playful-blob-a 1.15s both; }
.la-share-2-playful:hover .la-share-2-playful__fx-smile-a, .la-share-2-playful.la-on .la-share-2-playful__fx-smile-a { animation: la-share-2-playful-smile-a 1.15s both; }
.la-share-2-playful:hover .la-share-2-playful__b, .la-share-2-playful.la-on .la-share-2-playful__b { animation: la-share-2-playful-pop-b 1.15s both; }
.la-share-2-playful:hover .la-share-2-playful__fx-b, .la-share-2-playful.la-on .la-share-2-playful__fx-b { animation: la-share-2-playful-fill-b 1.15s both; }
.la-share-2-playful:hover .la-share-2-playful__fx-blob-b, .la-share-2-playful.la-on .la-share-2-playful__fx-blob-b { animation: la-share-2-playful-blob-b 1.15s both; }
.la-share-2-playful:hover .la-share-2-playful__fx-smile-b, .la-share-2-playful.la-on .la-share-2-playful__fx-smile-b { animation: la-share-2-playful-smile-b 1.15s both; }
@keyframes la-share-2-playful-src {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11.3% { transform: scale(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20% { transform: scale(1.22); animation-timing-function: linear; }
  71.3% { transform: scale(1.22); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.48%, 100% { transform: none; }
}
@keyframes la-share-2-playful-fill-src {
  0% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11.3% { transform: scale(1); animation-timing-function: linear; }
  71.3% { transform: scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.48%, 100% { transform: scale(0); }
}
@keyframes la-share-2-playful-smile-src {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  16.52% { opacity: 1; animation-timing-function: steps(1, end); }
  70.43%, 100% { opacity: 0; }
}
@keyframes la-share-2-playful-pop-a {
  0% { transform: none; animation-timing-function: linear; }
  28.7% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.65% { transform: scale(1.22); animation-timing-function: linear; }
  76.52% { transform: scale(1.22); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.96%, 100% { transform: none; }
}
@keyframes la-share-2-playful-fill-a {
  0% { transform: scale(0); animation-timing-function: linear; }
  28.7% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.91% { transform: scale(1); animation-timing-function: linear; }
  76.52% { transform: scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.96%, 100% { transform: scale(0); }
}
@keyframes la-share-2-playful-blob-a {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  13.91% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  30.43% { opacity: 1; transform: translate(12px, -7px); animation-timing-function: steps(1, end); }
  30.52%, 100% { opacity: 0; transform: none; }
}
@keyframes la-share-2-playful-smile-a {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  36.52% { opacity: 1; animation-timing-function: steps(1, end); }
  75.65%, 100% { opacity: 0; }
}
@keyframes la-share-2-playful-pop-b {
  0% { transform: none; animation-timing-function: linear; }
  39.13% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.09% { transform: scale(1.22); animation-timing-function: linear; }
  86.96% { transform: scale(1.22); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.39%, 100% { transform: none; }
}
@keyframes la-share-2-playful-fill-b {
  0% { transform: scale(0); animation-timing-function: linear; }
  39.13% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.35% { transform: scale(1); animation-timing-function: linear; }
  86.96% { transform: scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.39%, 100% { transform: scale(0); }
}
@keyframes la-share-2-playful-blob-b {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  24.35% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  40.87% { opacity: 1; transform: translate(12px, 7px); animation-timing-function: steps(1, end); }
  40.96%, 100% { opacity: 0; transform: none; }
}
@keyframes la-share-2-playful-smile-b {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  46.96% { opacity: 1; animation-timing-function: steps(1, end); }
  86.09%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-share-2-playful .la-share-2-playful__src, .la-share-2-playful .la-share-2-playful__fx-src, .la-share-2-playful .la-share-2-playful__fx-smile-src, .la-share-2-playful .la-share-2-playful__a, .la-share-2-playful .la-share-2-playful__fx-a, .la-share-2-playful .la-share-2-playful__fx-blob-a, .la-share-2-playful .la-share-2-playful__fx-smile-a, .la-share-2-playful .la-share-2-playful__b, .la-share-2-playful .la-share-2-playful__fx-b, .la-share-2-playful .la-share-2-playful__fx-blob-b, .la-share-2-playful .la-share-2-playful__fx-smile-b { animation: none !important; } }
`

export function Share2PlayfulIcon({ size = 24, animate, className, ...props }: Share2PlayfulIconProps) {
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
      className={`la-share-2-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-share-2-playful-faces-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-share-2-playful__fx-smile-src" stroke="#000" strokeWidth={1.4} d="M4.4 10.5v.4M7.6 10.5v.4M3.9 13.1q2.1 2.2 4.2 0" />
          <path className="la-share-2-playful__fx-smile-a" stroke="#000" strokeWidth={1.4} d="M16.4 3.5v.4M19.6 3.5v.4M15.9 6.1q2.1 2.2 4.2 0" />
          <path className="la-share-2-playful__fx-smile-b" stroke="#000" strokeWidth={1.4} d="M16.4 17.5v.4M19.6 17.5v.4M15.9 20.1q2.1 2.2 4.2 0" />
        </mask>
      </defs>
      <g mask={`url(#la-share-2-playful-faces-${uid})`}>
      <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
      <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
      <circle className="la-share-2-playful__fx-blob-a" cx="6" cy="12" r="2.6" fill="currentColor" stroke="none" />
      <circle className="la-share-2-playful__fx-blob-b" cx="6" cy="12" r="2.6" fill="currentColor" stroke="none" />
      <g className="la-share-2-playful__src">
        <circle className="la-share-2-playful__fx-src" cx="6" cy="12" r="3" fill="currentColor" />
        <circle cx="6" cy="12" r="3" />
      </g>
      <g className="la-share-2-playful__a">
        <circle className="la-share-2-playful__fx-a" cx="18" cy="5" r="3" fill="currentColor" />
        <circle cx="18" cy="5" r="3" />
      </g>
      <g className="la-share-2-playful__b">
        <circle className="la-share-2-playful__fx-b" cx="18" cy="19" r="3" fill="currentColor" />
        <circle cx="18" cy="19" r="3" />
      </g>
      </g>
    </svg>
  )
}

export default Share2PlayfulIcon
