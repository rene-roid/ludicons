import { useId, type SVGProps } from 'react'

export interface OctagonIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// What it is on the road: the sign is painted in solid from the middle out, and the word goes up on it in white, one
// letter at a time, S, T, O, P. It stands there a beat, then the paint draws back to the middle.
const css = `
.la-octagon__fx-paint { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-octagon__fx-s, .la-octagon__fx-t, .la-octagon__fx-o, .la-octagon__fx-p { opacity: 0; }
@keyframes la-octagon-paint {
0%, 4.9% { opacity: 0; transform: scale(.15); }
5% { opacity: 1; transform: scale(.15); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
14%, 79% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .4); }
90% { opacity: 1; transform: scale(.15); }
90.1%, 100% { opacity: 0; transform: scale(.15); }
}
@keyframes la-octagon-s {
0% { opacity: 0; }
17% { opacity: 1; }
95%, 100% { opacity: 0; }
}
.la-octagon:hover .la-octagon__fx-s, .la-octagon.la-on .la-octagon__fx-s { animation: la-octagon-s 1.2s steps(1, end) both; }
@keyframes la-octagon-t {
0% { opacity: 0; }
26% { opacity: 1; }
95%, 100% { opacity: 0; }
}
.la-octagon:hover .la-octagon__fx-t, .la-octagon.la-on .la-octagon__fx-t { animation: la-octagon-t 1.2s steps(1, end) both; }
@keyframes la-octagon-o {
0% { opacity: 0; }
35% { opacity: 1; }
95%, 100% { opacity: 0; }
}
.la-octagon:hover .la-octagon__fx-o, .la-octagon.la-on .la-octagon__fx-o { animation: la-octagon-o 1.2s steps(1, end) both; }
@keyframes la-octagon-p {
0% { opacity: 0; }
44% { opacity: 1; }
95%, 100% { opacity: 0; }
}
.la-octagon:hover .la-octagon__fx-p, .la-octagon.la-on .la-octagon__fx-p { animation: la-octagon-p 1.2s steps(1, end) both; }
.la-octagon:hover .la-octagon__fx-paint, .la-octagon.la-on .la-octagon__fx-paint { animation: la-octagon-paint 1.2s both; }
@media (prefers-reduced-motion: reduce) { .la-octagon .la-octagon__fx-s, .la-octagon .la-octagon__fx-t, .la-octagon .la-octagon__fx-o, .la-octagon .la-octagon__fx-p, .la-octagon .la-octagon__fx-paint { animation: none !important; } }
`

export function OctagonIcon({ size = 24, animate, className, ...props }: OctagonIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const wordId = `la-octagon-word-${uid}`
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
      className={`la-octagon${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={wordId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-octagon__fx-s" stroke="#000" strokeWidth="1.5" d="M5.8 9.7C5.4 8.8 3.3 8.7 3.3 10.5S5.9 11.9 5.9 13.5S3.7 15.2 3.2 14.2" />
          <path className="la-octagon__fx-t" stroke="#000" strokeWidth="1.5" d="M8.3 9h2.8M9.7 9v6" />
          <path className="la-octagon__fx-o" stroke="#000" strokeWidth="1.5" d="M14.4 9a1.3 1.3 0 0 1 1.3 1.3v3.4a1.3 1.3 0 0 1-2.6 0v-3.4a1.3 1.3 0 0 1 1.3-1.3z" />
          <path className="la-octagon__fx-p" stroke="#000" strokeWidth="1.5" d="M18.1 15v-6h1.2a1.6 1.6 0 0 1 0 3.2h-1.2" />
        </mask>
      </defs>
      <g mask={`url(#${wordId})`}>
        <path className="la-octagon__fx-paint" d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" fill="currentColor" stroke="none" />
      </g>
      <path d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" />
    </svg>
  )
}

export default OctagonIcon
