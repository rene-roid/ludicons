import { useId, type SVGProps } from 'react'

export interface HourglassIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Time runs: the hourglass is turned over with its sand in the top, the sand streams down through the neck and piles up underneath
// until the last grain is through, and it is turned over again.
const css = `
.la-hourglass { overflow: visible; }
.la-hourglass .la-hourglass__glass { transform-box: view-box; transform-origin: 12px 12px; }
.la-hourglass .la-hourglass__fx-packed, .la-hourglass .la-hourglass__fx-top, .la-hourglass .la-hourglass__fx-pile, .la-hourglass .la-hourglass__fx-stream { opacity: 0; }
.la-hourglass:hover .la-hourglass__glass, .la-hourglass.la-on .la-hourglass__glass { animation: la-hourglass-glass 1.4s both; }
.la-hourglass:hover .la-hourglass__fx-packed, .la-hourglass.la-on .la-hourglass__fx-packed { animation: la-hourglass-fx-packed 1.4s both; }
.la-hourglass:hover .la-hourglass__fx-top, .la-hourglass.la-on .la-hourglass__fx-top { animation: la-hourglass-fx-top 1.4s both; }
.la-hourglass:hover .la-hourglass__drain, .la-hourglass.la-on .la-hourglass__drain { animation: la-hourglass-drain 1.4s both; }
.la-hourglass:hover .la-hourglass__fx-pile, .la-hourglass.la-on .la-hourglass__fx-pile { animation: la-hourglass-fx-pile 1.4s both; }
.la-hourglass:hover .la-hourglass__rise, .la-hourglass.la-on .la-hourglass__rise { animation: la-hourglass-rise 1.4s both; }
.la-hourglass:hover .la-hourglass__fx-stream, .la-hourglass.la-on .la-hourglass__fx-stream { animation: la-hourglass-fx-stream 1.4s both; }
@keyframes la-hourglass-glass {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.57% { transform: rotate(180deg); animation-timing-function: steps(1, end); }
  23.64% { transform: none; animation-timing-function: steps(1, end); }
  70% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95% { transform: rotate(180deg); animation-timing-function: steps(1, end); }
  95.36% { transform: none; }
  100% { transform: none; }
}
@keyframes la-hourglass-fx-packed {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.71% { opacity: 1; animation-timing-function: steps(1, end); }
  23.57% { opacity: 0; animation-timing-function: steps(1, end); }
  70% { opacity: 1; animation-timing-function: steps(1, end); }
  82.86% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-hourglass-fx-top {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  23.57% { opacity: 1; animation-timing-function: steps(1, end); }
  64.29% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-hourglass-drain {
  0% { transform: none; animation-timing-function: linear; }
  25% { transform: none; animation-timing-function: linear; }
  63.57% { transform: translateY(9.5px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-hourglass-fx-pile {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  29.29% { opacity: 1; animation-timing-function: steps(1, end); }
  70% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-hourglass-rise {
  0% { transform: translateY(8px); animation-timing-function: linear; }
  28.57% { transform: translateY(8px); animation-timing-function: linear; }
  65.71% { transform: none; }
  100% { transform: none; }
}
@keyframes la-hourglass-fx-stream {
  0% { opacity: 0; stroke-dashoffset: .9; animation-timing-function: steps(1, end); }
  24.29% { opacity: 1; stroke-dashoffset: .9; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30% { opacity: 1; stroke-dashoffset: 0; animation-timing-function: linear; }
  62.14% { opacity: 1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66.43% { opacity: 1; stroke-dashoffset: -.9; animation-timing-function: steps(1, end); }
  66.79% { opacity: 0; stroke-dashoffset: -.9; }
  100% { opacity: 0; stroke-dashoffset: -.9; }
}
@media (prefers-reduced-motion: reduce) { .la-hourglass .la-hourglass__glass, .la-hourglass .la-hourglass__fx-packed, .la-hourglass .la-hourglass__fx-top, .la-hourglass .la-hourglass__drain, .la-hourglass .la-hourglass__fx-pile, .la-hourglass .la-hourglass__rise, .la-hourglass .la-hourglass__fx-stream { animation: none !important; } }
`

export function HourglassIcon({ size = 24, animate, className, ...props }: HourglassIconProps) {
  const uid = `la-hourglass-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-hourglass${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${uid}-upper`}><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2z" /></clipPath>
        <clipPath id={`${uid}-lower`}><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22z" /></clipPath>
      </defs>
      <g className="la-hourglass__glass">
        <g fill="currentColor" stroke="none">
          <path className="la-hourglass__fx-packed" d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22z" />
          <g clipPath={`url(#${uid}-upper)`}><g className="la-hourglass__drain"><path className="la-hourglass__fx-top" d="M6 2.5h12V13H6z" /></g></g>
          <g clipPath={`url(#${uid}-lower)`}><g className="la-hourglass__rise"><path className="la-hourglass__fx-pile" d="M5 31V18.5Q9 14.5 12 13.5q3 1 7 5V31z" /></g></g>
        </g>
        <path className="la-hourglass__fx-stream" pathLength={1} strokeDasharray="1 2" strokeWidth={1.6} strokeLinecap="butt" d="M12 11v10" />
        <path d="M5 22h14" />
        <path d="M5 2h14" />
        <path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" />
        <path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" />
      </g>
    </svg>
  )
}

export default HourglassIcon
