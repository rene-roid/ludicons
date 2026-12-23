import { useId, type SVGProps } from 'react'

export interface HourglassCogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A clockwork hourglass: the cog is geared to it and cranks it over, the sand streams down through the neck and piles up underneath,
// and when the last grain is through the cog cranks it over again. A whole glass stands in for the cut one while it turns.
const css = `
.la-hourglass-cog { overflow: visible; }
.la-hourglass-cog .la-hourglass-cog__glass { transform-box: view-box; transform-origin: 12px 12px; }
.la-hourglass-cog .la-hourglass-cog__cog { transform-box: view-box; transform-origin: 18px 18px; }
.la-hourglass-cog .la-hourglass-cog__fx-whole, .la-hourglass-cog .la-hourglass-cog__fx-packed, .la-hourglass-cog .la-hourglass-cog__fx-top, .la-hourglass-cog .la-hourglass-cog__fx-pile, .la-hourglass-cog .la-hourglass-cog__fx-stream { opacity: 0; }
.la-hourglass-cog:hover .la-hourglass-cog__glass, .la-hourglass-cog.la-on .la-hourglass-cog__glass { animation: la-hourglass-cog-glass 1.4s both; }
.la-hourglass-cog:hover .la-hourglass-cog__fx-packed, .la-hourglass-cog.la-on .la-hourglass-cog__fx-packed { animation: la-hourglass-cog-fx-packed 1.4s both; }
.la-hourglass-cog:hover .la-hourglass-cog__fx-top, .la-hourglass-cog.la-on .la-hourglass-cog__fx-top { animation: la-hourglass-cog-fx-top 1.4s both; }
.la-hourglass-cog:hover .la-hourglass-cog__drain, .la-hourglass-cog.la-on .la-hourglass-cog__drain { animation: la-hourglass-cog-drain 1.4s both; }
.la-hourglass-cog:hover .la-hourglass-cog__fx-pile, .la-hourglass-cog.la-on .la-hourglass-cog__fx-pile { animation: la-hourglass-cog-fx-pile 1.4s both; }
.la-hourglass-cog:hover .la-hourglass-cog__rise, .la-hourglass-cog.la-on .la-hourglass-cog__rise { animation: la-hourglass-cog-rise 1.4s both; }
.la-hourglass-cog:hover .la-hourglass-cog__fx-stream, .la-hourglass-cog.la-on .la-hourglass-cog__fx-stream { animation: la-hourglass-cog-fx-stream 1.4s both; }
.la-hourglass-cog:hover .la-hourglass-cog__cut, .la-hourglass-cog.la-on .la-hourglass-cog__cut { animation: la-hourglass-cog-cut 1.4s both; }
.la-hourglass-cog:hover .la-hourglass-cog__fx-whole, .la-hourglass-cog.la-on .la-hourglass-cog__fx-whole { animation: la-hourglass-cog-fx-whole 1.4s both; }
.la-hourglass-cog:hover .la-hourglass-cog__cog, .la-hourglass-cog.la-on .la-hourglass-cog__cog { animation: la-hourglass-cog-cog 1.4s both; }
@keyframes la-hourglass-cog-glass {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.57% { transform: rotate(180deg); animation-timing-function: steps(1, end); }
  23.64% { transform: none; animation-timing-function: steps(1, end); }
  70% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95% { transform: rotate(180deg); animation-timing-function: steps(1, end); }
  95.36% { transform: none; }
  100% { transform: none; }
}
@keyframes la-hourglass-cog-fx-packed {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.71% { opacity: 1; animation-timing-function: steps(1, end); }
  23.57% { opacity: 0; animation-timing-function: steps(1, end); }
  70% { opacity: 1; animation-timing-function: steps(1, end); }
  82.86% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-hourglass-cog-fx-top {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  23.57% { opacity: 1; animation-timing-function: steps(1, end); }
  64.29% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-hourglass-cog-drain {
  0% { transform: none; animation-timing-function: linear; }
  25% { transform: none; animation-timing-function: linear; }
  63.57% { transform: translateY(9.5px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-hourglass-cog-fx-pile {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  29.29% { opacity: 1; animation-timing-function: steps(1, end); }
  70% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-hourglass-cog-rise {
  0% { transform: translateY(8px); animation-timing-function: linear; }
  28.57% { transform: translateY(8px); animation-timing-function: linear; }
  65.71% { transform: none; }
  100% { transform: none; }
}
@keyframes la-hourglass-cog-fx-stream {
  0% { opacity: 0; stroke-dashoffset: .9; animation-timing-function: steps(1, end); }
  24.29% { opacity: 1; stroke-dashoffset: .9; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30% { opacity: 1; stroke-dashoffset: 0; animation-timing-function: linear; }
  62.14% { opacity: 1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66.43% { opacity: 1; stroke-dashoffset: -.9; animation-timing-function: steps(1, end); }
  66.79% { opacity: 0; stroke-dashoffset: -.9; }
  100% { opacity: 0; stroke-dashoffset: -.9; }
}
@keyframes la-hourglass-cog-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.43% { opacity: 0; animation-timing-function: steps(1, end); }
  95.36% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-hourglass-cog-fx-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.43% { opacity: 1; animation-timing-function: steps(1, end); }
  95.36% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-hourglass-cog-cog {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.57% { transform: rotate(-180deg); animation-timing-function: linear; }
  70% { transform: rotate(-180deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  95.36% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-hourglass-cog .la-hourglass-cog__glass, .la-hourglass-cog .la-hourglass-cog__fx-packed, .la-hourglass-cog .la-hourglass-cog__fx-top, .la-hourglass-cog .la-hourglass-cog__drain, .la-hourglass-cog .la-hourglass-cog__fx-pile, .la-hourglass-cog .la-hourglass-cog__rise, .la-hourglass-cog .la-hourglass-cog__fx-stream, .la-hourglass-cog .la-hourglass-cog__cut, .la-hourglass-cog .la-hourglass-cog__fx-whole, .la-hourglass-cog .la-hourglass-cog__cog { animation: none !important; } }
`

export function HourglassCogIcon({ size = 24, animate, className, ...props }: HourglassCogIconProps) {
  const uid = `la-hourglass-cog-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
        <clipPath id={`${uid}-upper`}><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2z" /></clipPath>
        <clipPath id={`${uid}-lower`}><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22z" /></clipPath>
        <mask id={`${uid}-clear`} maskUnits="userSpaceOnUse" x="-24" y="-24" width="72" height="72">
          <rect x="-24" y="-24" width="72" height="72" fill="#fff" stroke="none" />
          <circle cx="18" cy="18" r="6.4" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${uid}-clear)`}>
        <g className="la-hourglass-cog__glass">
          <g fill="currentColor" stroke="none">
            <path className="la-hourglass-cog__fx-packed" d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22z" />
            <g clipPath={`url(#${uid}-upper)`}><g className="la-hourglass-cog__drain"><path className="la-hourglass-cog__fx-top" d="M6 2.5h12V13H6z" /></g></g>
            <g clipPath={`url(#${uid}-lower)`}><g className="la-hourglass-cog__rise"><path className="la-hourglass-cog__fx-pile" d="M5 31V18.5Q9 14.5 12 13.5q3 1 7 5V31z" /></g></g>
          </g>
          <path className="la-hourglass-cog__fx-stream" pathLength={1} strokeDasharray="1 2" strokeWidth={1.6} strokeLinecap="butt" d="M12 11v10" />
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
