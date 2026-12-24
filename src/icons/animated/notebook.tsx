import { type SVGProps, useId } from 'react'

export interface NotebookIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Snap: the elastic band that keeps the notebook shut is pulled out to the left like a bowstring and let go; it slaps back onto
// the cover, thick for a moment, and the notebook jumps with the blow. The bent band is an arc of a circle that gets smaller the
// further it is pulled.
const css = `
.la-notebook .la-notebook__fx-bow { opacity: 0; }
.la-notebook:hover .la-notebook__band, .la-notebook.la-on .la-notebook__band { animation: la-notebook-band 0.9s both; }
.la-notebook:hover .la-notebook__fx-bow, .la-notebook.la-on .la-notebook__fx-bow { animation: la-notebook-bow 0.9s both; }
.la-notebook:hover .la-notebook__fx-bow-arc, .la-notebook.la-on .la-notebook__fx-bow-arc { animation: la-notebook-bow-arc 0.9s both; }
.la-notebook:hover .la-notebook__book, .la-notebook.la-on .la-notebook__book { animation: la-notebook-book 0.9s both; }
@keyframes la-notebook-band {
  0% { opacity: 1; stroke-width: 2; animation-timing-function: steps(1, end); }
  3.333% { opacity: 0; stroke-width: 2; animation-timing-function: steps(1, end); }
  47.778% { opacity: 1; stroke-width: 4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.444%, 100% { opacity: 1; stroke-width: 2; }
}
@keyframes la-notebook-bow {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.333% { opacity: 1; animation-timing-function: steps(1, end); }
  47.778%, 100% { opacity: 0; }
}
@keyframes la-notebook-bow-arc {
  0%, 3.333% { r: 100.3px; cx: 115.8px; animation-timing-function: linear; }
  8.889% { r: 28.7px; cx: 42.9px; animation-timing-function: linear; }
  14.444% { r: 15.7px; cx: 28.1px; animation-timing-function: linear; }
  20% { r: 12.5px; cx: 23.5px; animation-timing-function: linear; }
  27.778% { r: 11.2px; cx: 21px; animation-timing-function: linear; }
  36.667% { r: 10.9px; cx: 20.3px; animation-timing-function: linear; }
  40% { r: 13.4px; cx: 24.9px; animation-timing-function: linear; }
  42.778% { r: 26px; cx: 40px; animation-timing-function: linear; }
  45% { r: 83.6px; cx: 99px; animation-timing-function: linear; }
  47.778%, 100% { r: 100.3px; cx: 115.8px; }
}
@keyframes la-notebook-book {
  0%, 47.222% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.333% { transform: translateX(1.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82.222%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-notebook .la-notebook__band, .la-notebook .la-notebook__fx-bow, .la-notebook .la-notebook__fx-bow-arc, .la-notebook .la-notebook__book { animation: none !important; } }
`

export function NotebookIcon({ size = 24, animate, className, ...props }: NotebookIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const coverId = `la-notebook-cover-${uid}`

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
      className={`la-notebook${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={coverId}>
          <rect width="12" height="20" x="6" y="2" />
        </clipPath>
      </defs>
      <g className="la-notebook__book">
        <path d="M2 6h4" />
        <path d="M2 10h4" />
        <path d="M2 14h4" />
        <path d="M2 18h4" />
        <rect width="16" height="20" x="4" y="2" rx="2" />
        <path className="la-notebook__band" d="M16 2v20" />
      </g>
      <g className="la-notebook__fx-bow" clipPath={`url(#${coverId})`}>
        <circle className="la-notebook__fx-bow-arc" cx="116" cy="12" r="100" />
      </g>
    </svg>
  )
}

export default NotebookIcon
