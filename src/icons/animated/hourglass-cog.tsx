import { type SVGProps, useId } from 'react'

export interface HourglassCogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Clockwork: sand settles in the bottom, the cog turns the glass over once, unhurried, and the sand runs down through
// the neck and piles up underneath until the last of it has gone. A whole glass stands in for the cut one while it
// turns.
const css = `
.la-hourglass-cog { overflow: visible; }
.la-hourglass-cog .la-hourglass-cog__glass { transform-box: view-box; transform-origin: 12px 12px; }
.la-hourglass-cog .la-hourglass-cog__cog { transform-box: view-box; transform-origin: 18px 18px; }
.la-hourglass-cog .la-hourglass-cog__fx-whole { opacity: 0; }
.la-hourglass-cog .la-hourglass-cog__fx-pile { opacity: 0; }
.la-hourglass-cog .la-hourglass-cog__fx-top { opacity: 0; }
.la-hourglass-cog .la-hourglass-cog__fx-stream { opacity: 0; }
.la-hourglass-cog:hover .la-hourglass-cog__glass, .la-hourglass-cog.la-on .la-hourglass-cog__glass { animation: la-hourglass-cog-glass 1.1s both; }
.la-hourglass-cog:hover .la-hourglass-cog__fx-pile, .la-hourglass-cog.la-on .la-hourglass-cog__fx-pile { animation: la-hourglass-cog-pile 1.1s both; }
.la-hourglass-cog:hover .la-hourglass-cog__fx-top, .la-hourglass-cog.la-on .la-hourglass-cog__fx-top { animation: la-hourglass-cog-top 1.1s both; }
.la-hourglass-cog:hover .la-hourglass-cog__fx-stream, .la-hourglass-cog.la-on .la-hourglass-cog__fx-stream { animation: la-hourglass-cog-stream 1.1s both; }
.la-hourglass-cog:hover .la-hourglass-cog__cog, .la-hourglass-cog.la-on .la-hourglass-cog__cog { animation: la-hourglass-cog-cog 1.1s both; }
.la-hourglass-cog:hover .la-hourglass-cog__cut, .la-hourglass-cog.la-on .la-hourglass-cog__cut { animation: la-hourglass-cog-cut 1.1s both; }
.la-hourglass-cog:hover .la-hourglass-cog__fx-whole, .la-hourglass-cog.la-on .la-hourglass-cog__fx-whole { animation: la-hourglass-cog-whole 1.1s both; }
@keyframes la-hourglass-cog-glass {
  0%, 15.45% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  45.45% { transform: rotate(180deg); animation-timing-function: steps(1, end); }
  45.55%, 100% { transform: none; }
}
@keyframes la-hourglass-cog-pile {
  0% { transform: translateY(9px); opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.45%, 45.45% { transform: translateY(-6px); opacity: 1; animation-timing-function: steps(1, end); }
  45.55%, 49.09% { transform: translateY(9px); opacity: 1; animation-timing-function: linear; }
  74.55%, 77.27% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.55%, 100% { transform: translateY(9px); opacity: 1; }
}
@keyframes la-hourglass-cog-top {
  0% { transform: translateY(-11px); opacity: 1; animation-timing-function: steps(1, end); }
  45.45%, 46.36% { transform: none; opacity: 1; animation-timing-function: linear; }
  73.64%, 100% { transform: translateY(9.5px); opacity: 1; }
}
@keyframes la-hourglass-cog-stream {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 1.06; opacity: 1; animation-timing-function: steps(1, end); }
  45.45% { stroke-dasharray: 1.05 3; stroke-dashoffset: 1.06; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  50.91%, 71.82% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  77.27%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: -1.06; opacity: 1; }
}
@keyframes la-hourglass-cog-cog {
  0%, 15.45% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  45.45% { transform: rotate(-180deg); animation-timing-function: steps(1, end); }
  45.55%, 100% { transform: none; }
}
@keyframes la-hourglass-cog-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  15% { opacity: 0; animation-timing-function: steps(1, end); }
  45.91%, 100% { opacity: 1; }
}
@keyframes la-hourglass-cog-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  15% { opacity: 1; animation-timing-function: steps(1, end); }
  45.91%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-hourglass-cog .la-hourglass-cog__glass, .la-hourglass-cog .la-hourglass-cog__fx-pile, .la-hourglass-cog .la-hourglass-cog__fx-top, .la-hourglass-cog .la-hourglass-cog__fx-stream, .la-hourglass-cog .la-hourglass-cog__cog, .la-hourglass-cog .la-hourglass-cog__cut, .la-hourglass-cog .la-hourglass-cog__fx-whole { animation: none !important; } }
`

export function HourglassCogIcon({ size = 24, animate, className, ...props }: HourglassCogIconProps) {
  const id = `la-hourglass-cog-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-hourglass-cog${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-upper`}><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2z" /></clipPath>
        <clipPath id={`${id}-lower`}><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22z" /></clipPath>
        <mask id={`${id}-clear`} maskUnits="userSpaceOnUse" x="-24" y="-24" width="72" height="72">
          <rect x="-24" y="-24" width="72" height="72" fill="#fff" stroke="none" />
          <circle cx="18" cy="18" r="6.4" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${id}-clear)`}>
        <g className="la-hourglass-cog__glass">
          <g clipPath={`url(#${id}-upper)`}>
            <path className="la-hourglass-cog__fx-top" fill="currentColor" stroke="none" d="M6 2h12v11H6z" />
          </g>
          <g clipPath={`url(#${id}-lower)`}>
            <path className="la-hourglass-cog__fx-pile" fill="currentColor" stroke="none" d="M5 31V18.5Q9 14.5 12 13.5q3 1 7 5V31z" />
          </g>
          <path className="la-hourglass-cog__fx-stream" pathLength={1} strokeWidth={1.6} strokeLinecap="butt" d="M12 11v10" />
          <path className="la-hourglass-cog__fx-whole" d="M5 22h14M5 2h14M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" />
        </g>
      </g>
      <g className="la-hourglass-cog__cut">
        <path d="M17 2v4.172a2 2 0 0 1-.586 1.414l-8.828 8.828A2 2 0 0 0 7 17.828V22" />
        <path d="M5 22h6.159" />
        <path d="M5 2h14" />
        <path d="M7 2v4.172a2 2 0 0 0 .586 1.414l5.188 5.188" />
      </g>
      <g className="la-hourglass-cog__cog">
        <path d="m14.305 19.53.923-.382" />
        <path d="m15.228 16.852-.923-.383" />
        <path d="m16.852 15.228-.383-.923" />
        <path d="m16.852 20.772-.383.924" />
        <path d="m19.148 15.228.383-.923" />
        <path d="m19.53 21.696-.382-.924" />
        <path d="m20.772 16.852.924-.383" />
        <path d="m20.772 19.148.924.383" />
        <circle cx="18" cy="18" r="3" />
      </g>
    </svg>
  )
}

export default HourglassCogIcon
