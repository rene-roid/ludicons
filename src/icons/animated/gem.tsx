import { type SVGProps, useId } from 'react'

export interface GemIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Light runs through the stone: it catches the facets along the top one after another, turns round at the
// corner and comes back through the lower ones, until the whole gem stands solid with its edges in white; then
// it goes out the way it came.
const css = `
.la-gem .la-gem__fx-cut-t, .la-gem .la-gem__fx-cut-u, .la-gem .la-gem__fx-cut-v, .la-gem .la-gem__fx-cut-w, .la-gem .la-gem__fx-cut-x, .la-gem .la-gem__fx-cut-y, .la-gem .la-gem__fx-cut-z, .la-gem .la-gem__fx-a, .la-gem .la-gem__fx-b, .la-gem .la-gem__fx-c, .la-gem .la-gem__fx-d, .la-gem .la-gem__fx-e, .la-gem .la-gem__fx-f { opacity: 0; }
.la-gem:hover .la-gem__fx-a, .la-gem.la-on .la-gem__fx-a { animation: la-gem-a 1s both; }
.la-gem:hover .la-gem__fx-b, .la-gem.la-on .la-gem__fx-b { animation: la-gem-b 1s both; }
.la-gem:hover .la-gem__fx-c, .la-gem.la-on .la-gem__fx-c { animation: la-gem-c 1s both; }
.la-gem:hover .la-gem__fx-d, .la-gem.la-on .la-gem__fx-d { animation: la-gem-d 1s both; }
.la-gem:hover .la-gem__fx-e, .la-gem.la-on .la-gem__fx-e { animation: la-gem-e 1s both; }
.la-gem:hover .la-gem__fx-f, .la-gem.la-on .la-gem__fx-f { animation: la-gem-f 1s both; }
.la-gem:hover .la-gem__fx-cut-t, .la-gem.la-on .la-gem__fx-cut-t { animation: la-gem-t 1s both; }
.la-gem:hover .la-gem__fx-cut-u, .la-gem.la-on .la-gem__fx-cut-u { animation: la-gem-u 1s both; }
.la-gem:hover .la-gem__fx-cut-v, .la-gem.la-on .la-gem__fx-cut-v { animation: la-gem-v 1s both; }
.la-gem:hover .la-gem__fx-cut-w, .la-gem.la-on .la-gem__fx-cut-w { animation: la-gem-w 1s both; }
.la-gem:hover .la-gem__fx-cut-x, .la-gem.la-on .la-gem__fx-cut-x { animation: la-gem-x 1s both; }
.la-gem:hover .la-gem__fx-cut-y, .la-gem.la-on .la-gem__fx-cut-y { animation: la-gem-y 1s both; }
.la-gem:hover .la-gem__fx-cut-z, .la-gem.la-on .la-gem__fx-cut-z { animation: la-gem-z 1s both; }
@keyframes la-gem-a {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6% { opacity: 1; animation-timing-function: steps(1, end); }
  62%, 100% { opacity: 0; }
}
@keyframes la-gem-b {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12.5% { opacity: 1; animation-timing-function: steps(1, end); }
  68%, 100% { opacity: 0; }
}
@keyframes la-gem-c {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  19% { opacity: 1; animation-timing-function: steps(1, end); }
  74%, 100% { opacity: 0; }
}
@keyframes la-gem-d {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  26.5% { opacity: 1; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 0; }
}
@keyframes la-gem-e {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  33% { opacity: 1; animation-timing-function: steps(1, end); }
  86%, 100% { opacity: 0; }
}
@keyframes la-gem-f {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  39.5% { opacity: 1; animation-timing-function: steps(1, end); }
  92%, 100% { opacity: 0; }
}
@keyframes la-gem-t {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12.5% { opacity: 1; animation-timing-function: steps(1, end); }
  62%, 100% { opacity: 0; }
}
@keyframes la-gem-u {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  19% { opacity: 1; animation-timing-function: steps(1, end); }
  68%, 100% { opacity: 0; }
}
@keyframes la-gem-v {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  26.5% { opacity: 1; animation-timing-function: steps(1, end); }
  74%, 100% { opacity: 0; }
}
@keyframes la-gem-w {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  33% { opacity: 1; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 0; }
}
@keyframes la-gem-x {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  33% { opacity: 1; animation-timing-function: steps(1, end); }
  68%, 100% { opacity: 0; }
}
@keyframes la-gem-y {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  39.5% { opacity: 1; animation-timing-function: steps(1, end); }
  86%, 100% { opacity: 0; }
}
@keyframes la-gem-z {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  39.5% { opacity: 1; animation-timing-function: steps(1, end); }
  62%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-gem .la-gem__fx-a, .la-gem .la-gem__fx-b, .la-gem .la-gem__fx-c, .la-gem .la-gem__fx-d, .la-gem .la-gem__fx-e, .la-gem .la-gem__fx-f, .la-gem .la-gem__fx-cut-t, .la-gem .la-gem__fx-cut-u, .la-gem .la-gem__fx-cut-v, .la-gem .la-gem__fx-cut-w, .la-gem .la-gem__fx-cut-x, .la-gem .la-gem__fx-cut-y, .la-gem .la-gem__fx-cut-z { animation: none !important; } }
`

export function GemIcon({ size = 24, animate, className, ...props }: GemIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const stoneId = `la-gem-stone-${uid}`
  const edgesId = `la-gem-edges-${uid}`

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
      className={`la-gem${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={stoneId}>
          <path d="M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z" />
        </clipPath>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={edgesId}>
          <path d="M-12-12h48v48h-48z" fill="#fff" stroke="none" />
          <path className="la-gem__fx-cut-t" d="M10.5 3 8 9" stroke="#000" strokeWidth={1.6} />
          <path className="la-gem__fx-cut-u" d="m13.5 3 2.5 6" stroke="#000" strokeWidth={1.6} />
          <path className="la-gem__fx-cut-v" d="M16 9h6" stroke="#000" strokeWidth={1.6} />
          <path className="la-gem__fx-cut-w" d="m16 9-4 13" stroke="#000" strokeWidth={1.6} />
          <path className="la-gem__fx-cut-x" d="M8 9h8" stroke="#000" strokeWidth={1.6} />
          <path className="la-gem__fx-cut-y" d="m8 9 4 13" stroke="#000" strokeWidth={1.6} />
          <path className="la-gem__fx-cut-z" d="M2 9h6" stroke="#000" strokeWidth={1.6} />
        </mask>
      </defs>
      <g mask={`url(#${edgesId})`}>
        <path d="M10.5 3 8 9l4 13 4-13-2.5-6" />
        <path d="M2 9h20" />
        <g clipPath={`url(#${stoneId})`} fill="currentColor" stroke="none">
          <path className="la-gem__fx-a" d="M0 9V0h11.75L8 9z" />
          <path className="la-gem__fx-b" d="M8 9l3.75-9h.5L16 9z" />
          <path className="la-gem__fx-c" d="M16 9l-3.75-9H24v9z" />
          <path className="la-gem__fx-d" d="M16 9h8v15H12v-2z" />
          <path className="la-gem__fx-e" d="M8 9h8l-4 13z" />
          <path className="la-gem__fx-f" d="M0 9h8l4 13v2H0z" />
        </g>
      </g>
      <path d="M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z" />
    </svg>
  )
}

export default GemIcon
