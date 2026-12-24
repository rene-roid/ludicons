import { type SVGProps, useId } from 'react'

export interface SoupIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Served hot: the bowl fills with soup to the brim while the steam drifts up off it, one wisp after another; new
// wisps rise in their place and the bowl is emptied again.
const css = `
.la-soup .la-soup__fx-soup { opacity: 0; }
.la-soup:hover .la-soup__steam-a, .la-soup.la-on .la-soup__steam-a { animation: la-soup-steam-a 1.1s both; }
.la-soup:hover .la-soup__steam-b, .la-soup.la-on .la-soup__steam-b { animation: la-soup-steam-b 1.1s both; }
.la-soup:hover .la-soup__steam-c, .la-soup.la-on .la-soup__steam-c { animation: la-soup-steam-c 1.1s both; }
.la-soup:hover .la-soup__fx-soup, .la-soup.la-on .la-soup__fx-soup { animation: la-soup-fx-soup 1.1s both; }
.la-soup:hover .la-soup__level, .la-soup.la-on .la-soup__level { animation: la-soup-level 1.1s both; }
@keyframes la-soup-steam-a {
  0%, 3.64% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  72.73% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 2.1; animation-timing-function: steps(1, end); }
  100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-soup-steam-b {
  0%, 13.64% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  82.73% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 2.1; animation-timing-function: steps(1, end); }
  100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-soup-steam-c {
  0%, 23.64% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  92.73% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 2.1; animation-timing-function: steps(1, end); }
  100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-soup-fx-soup {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96.36%, 100% { opacity: 0; }
}
@keyframes la-soup-level {
  0% { transform: translate(0px, 9px); animation-timing-function: cubic-bezier(.35, 0, .3, 1); }
  36.36%, 56.36% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  95.45% { transform: translate(0px, 9px); animation-timing-function: steps(1, end); }
  100% { transform: translate(0px, 0px); }
}
@media (prefers-reduced-motion: reduce) { .la-soup .la-soup__steam-a, .la-soup .la-soup__steam-b, .la-soup .la-soup__steam-c, .la-soup .la-soup__fx-soup, .la-soup .la-soup__level { animation: none !important; } }
`

export function SoupIcon({ size = 24, animate, className, ...props }: SoupIconProps) {
  const id = `la-soup-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-soup${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-level`}>
          <rect className="la-soup__level" x="2" y="12" width="20" height="9.5" />
        </clipPath>
      </defs>
      <path className="la-soup__steam-b" pathLength={1} d="M11.248 3c.273.1.808.53.747 1.36-.05.83-.938 1.2-.989 2.02-.06.78.333 1.24.727 1.62" />
      <path className="la-soup__steam-a" pathLength={1} d="M16.252 3c.268.1.794.53.745 1.36-.06.83-.923 1.2-.993 2.02-.05.78.338 1.24.725 1.62" />
      <path className="la-soup__steam-c" pathLength={1} d="M6.252 3c.268.1.794.53.745 1.36-.06.83-.923 1.2-.993 2.02-.05.78.338 1.24.735 1.62" />
      <path d="M19.5 12 22 6" />
      <path d="M7 21h10" />
      <path d="M4 12a1 1 0 0 0-.99 1.133A9 9 0 0 0 12 21a9 9 0 0 0 8.99-7.867A1 1 0 0 0 20 12z" />
      <g clipPath={`url(#${id}-level)`}>
        <path className="la-soup__fx-soup" fill="currentColor" stroke="none" d="M4 12a1 1 0 0 0-.99 1.133A9 9 0 0 0 12 21a9 9 0 0 0 8.99-7.867A1 1 0 0 0 20 12z" />
      </g>
    </svg>
  )
}

export default SoupIcon
