import { type SVGProps, useId } from 'react'

export interface DatabaseCogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Driven: the drum fills up solid with data, and the cog cranks it round, the noughts and ones on it running past on
// its face; the cog stops, and the drum is read out and drains.
const css = `
.la-database-cog .la-database-cog__cog { transform-box: view-box; transform-origin: 18px 18px; }
.la-database-cog .la-database-cog__fx-ink { opacity: 0; }
.la-database-cog .la-database-cog__data { transform-box: view-box; transform-origin: 12px -4px; }
.la-database-cog:hover .la-database-cog__cog, .la-database-cog.la-on .la-database-cog__cog { animation: la-database-cog-cog 1.2s both; }
.la-database-cog:hover .la-database-cog__fx-ink, .la-database-cog.la-on .la-database-cog__fx-ink { animation: la-database-cog-level 1.2s both, la-database-cog-ink-show 1.2s both; }
.la-database-cog:hover .la-database-cog__data, .la-database-cog.la-on .la-database-cog__data { animation: la-database-cog-data 1.2s both; }
.la-database-cog:hover .la-database-cog__mid, .la-database-cog.la-on .la-database-cog__mid { animation: la-database-cog-mid-hide 1.2s both; }
@keyframes la-database-cog-cog {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10% { transform: rotate(-18deg); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  75% { transform: rotate(180deg); animation-timing-function: steps(1, end); }
  75.08%, 100% { transform: none; }
}
@keyframes la-database-cog-level {
  0% { transform: translate(0px, 17px); animation-timing-function: linear; }
  1.67% { transform: translate(0px, 17px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.17% { transform: none; animation-timing-function: linear; }
  75% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.17%, 100% { transform: translate(0px, 17px); }
}
@keyframes la-database-cog-ink-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.25% { opacity: 1; animation-timing-function: steps(1, end); }
  94.58%, 100% { opacity: 0; }
}
@keyframes la-database-cog-data {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10% { transform: rotate(-8deg); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  75% { transform: rotate(123deg); animation-timing-function: linear; }
  94.67% { transform: rotate(123deg); animation-timing-function: steps(1, end); }
  94.75%, 100% { transform: none; }
}
@keyframes la-database-cog-mid-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  5% { opacity: 0; animation-timing-function: steps(1, end); }
  82.08%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-database-cog .la-database-cog__cog, .la-database-cog .la-database-cog__fx-ink, .la-database-cog .la-database-cog__data, .la-database-cog .la-database-cog__mid { animation: none !important; } }
`

export function DatabaseCogIcon({ size = 24, animate, className, ...props }: DatabaseCogIconProps) {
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
      className={`la-database-cog${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-database-cog-drum-${uid}`}>
          <path d="M3 5a9 3 0 0 0 18 0v14a9 3 0 0 1-18 0z" />
        </clipPath>
        <mask id={`la-database-cog-records-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <path stroke="#000" d="M3 12a9 3 0 0 0 18 0" />
          <path className="la-database-cog__data" stroke="#000" strokeWidth={1.35} d="M17.05 -17.64C16.87 -17 16.25 -16.62 15.67 -16.78C15.08 -16.95 14.76 -17.6 14.94 -18.24C15.03 -18.56 15.12 -18.88 15.21 -19.2C15.4 -19.84 16.02 -20.22 16.6 -20.05C17.19 -19.89 17.51 -19.23 17.33 -18.6ZM20.77 -14.68C20.4 -14.74 20.04 -14.81 19.67 -14.87C20.34 -15.78 21.02 -16.69 21.69 -17.6M24.76 -10.97C24.2 -10.61 23.49 -10.73 23.15 -11.24C22.82 -11.75 23.01 -12.46 23.56 -12.82C23.84 -13 24.12 -13.18 24.4 -13.36C24.96 -13.73 25.67 -13.6 26.01 -13.1C26.34 -12.59 26.15 -11.88 25.6 -11.52ZM25.62 -6.3C25.39 -6.59 25.15 -6.88 24.92 -7.17C26.03 -7.42 27.13 -7.66 28.24 -7.91M26.21 -0.89C25.55 -0.98 25.09 -1.55 25.17 -2.15C25.26 -2.75 25.86 -3.16 26.51 -3.07C26.84 -3.02 27.17 -2.98 27.5 -2.93C28.16 -2.84 28.62 -2.28 28.54 -1.68C28.45 -1.07 27.85 -0.66 27.2 -0.75ZM23.79 3.2C23.81 2.83 23.82 2.46 23.83 2.08C24.83 2.62 25.82 3.16 26.82 3.7M20.68 7.66C20.25 7.16 20.27 6.44 20.73 6.04C21.18 5.64 21.91 5.72 22.34 6.22C22.56 6.47 22.78 6.72 23 6.98C23.43 7.48 23.41 8.21 22.96 8.6C22.5 9 21.77 8.92 21.34 8.42ZM16.18 9.17C16.43 8.9 16.68 8.63 16.94 8.35C17.34 9.41 17.73 10.48 18.13 11.54M10.9 10.5C10.9 9.84 11.39 9.3 12 9.3C12.61 9.3 13.1 9.84 13.1 10.5C13.1 10.83 13.1 11.17 13.1 11.5C13.1 12.16 12.61 12.7 12 12.7C11.39 12.7 10.9 12.16 10.9 11.5ZM6.51 8.68C6.88 8.64 7.25 8.6 7.62 8.56C7.23 9.62 6.83 10.69 6.43 11.75M1.66 6.22C2.09 5.72 2.82 5.64 3.27 6.04C3.73 6.44 3.75 7.16 3.32 7.66C3.1 7.92 2.88 8.17 2.66 8.42C2.23 8.92 1.5 9 1.04 8.6C0.59 8.21 0.57 7.48 1 6.98Z" />
          <circle cx="18" cy="18" r="6.3" fill="#000" stroke="none" />
        </mask>
      </defs>
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 10.5V5" />
      <path className="la-database-cog__mid" d="M3 12a9 3 0 0 0 7.599 2.963" />
      <path d="M3 5v14a9 3 0 0 0 8.148 2.987" />
      <g mask={`url(#la-database-cog-records-${uid})`}>
        <g clipPath={`url(#la-database-cog-drum-${uid})`}>
          <path className="la-database-cog__fx-ink" fill="currentColor" stroke="none" d="M3 5a9 3 0 0 0 18 0v20H3z" />
        </g>
      </g>
      <g className="la-database-cog__cog">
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

export default DatabaseCogIcon
