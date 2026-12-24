import { type SVGProps, useId } from 'react'

export interface HamIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Carved: the cut face turns solid and stays where it is as one thick slice while the rest of the ham draws back from
// it; after a beat the ham closes up against the slice again and the face clears.
const css = `
.la-ham .la-ham__face, .la-ham .la-ham__space { transform-box: view-box; transform-origin: 8px 16px; }
.la-ham .la-ham__fx-apart, .la-ham .la-ham__fx-rim { opacity: 0; }
.la-ham .la-ham__fx-slice { opacity: 0; }
.la-ham:hover .la-ham__rind, .la-ham.la-on .la-ham__rind { animation: la-ham-rind 1.08s both; }
.la-ham:hover .la-ham__face, .la-ham.la-on .la-ham__face { animation: la-ham-face 1.08s both; }
.la-ham:hover .la-ham__space, .la-ham.la-on .la-ham__space { animation: la-ham-space 1.08s both; }
.la-ham:hover .la-ham__fx-apart, .la-ham.la-on .la-ham__fx-apart { animation: la-ham-apart 1.08s both; }
.la-ham:hover .la-ham__fx-rim, .la-ham.la-on .la-ham__fx-rim { animation: la-ham-rim 1.08s both; }
.la-ham:hover .la-ham__fx-slice, .la-ham.la-on .la-ham__fx-slice { animation: la-ham-slice 1.08s both; }
@keyframes la-ham-rind {
  0%, 19.44% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43.52%, 55.56% { transform: translate(3.3px, -3.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80.56%, 100% { transform: none; }
}
@keyframes la-ham-face {
  0%, 19.44% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43.52%, 55.56% { transform: translate(3.3px, -3.3px) scale(.89); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80.56%, 100% { transform: none; }
}
@keyframes la-ham-space {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.52%, 74.07% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.3%, 100% { transform: none; }
}
@keyframes la-ham-apart {
  0% { opacity: 0; stroke-width: 2; animation-timing-function: steps(1, end); }
  18.98% { opacity: 1; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43.52%, 55.56% { opacity: 1; stroke-width: 5.4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80.09% { opacity: 1; stroke-width: 2; animation-timing-function: steps(1, end); }
  80.19%, 100% { opacity: 0; stroke-width: 2; }
}
@keyframes la-ham-rim {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18.98% { opacity: 1; animation-timing-function: steps(1, end); }
  80.19%, 100% { opacity: 0; }
}
@keyframes la-ham-slice {
  0% { ; opacity: 1; animation-timing-function: linear; }
  100% { ; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-ham .la-ham__rind, .la-ham .la-ham__face, .la-ham .la-ham__space, .la-ham .la-ham__fx-apart, .la-ham .la-ham__fx-rim, .la-ham .la-ham__fx-slice { animation: none !important; } }
`

export function HamIcon({ size = 24, animate, className, ...props }: HamIconProps) {
  const id = `la-ham-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-ham${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-rind`}><path className="la-ham__rind" d="M-4.728 3.272 20.728 28.728 40 9 14-16z" /></clipPath>
        <mask id={`${id}-apart`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-ham__fx-apart" fill="#000" stroke="#000" d="M13.144 21.144A7.274 4.365 45 0 0 2.856 10.856a7.274 4.365 45 0 0 10.288 10.288" />
        </mask>
        <mask id={`${id}-space`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-ham__space" fill="#000" stroke="none" d="M13.144 21.144A7.274 4.365 45 0 0 2.856 10.856a7.274 4.365 45 0 0 10.288 10.288" />
        </mask>
      </defs>
      <g mask={`url(#${id}-apart)`}>
        <g clipPath={`url(#${id}-rind)`}>
          <path d="M13.144 21.144A7.274 10.445 45 1 0 2.856 10.856" />
        </g>
        <g className="la-ham__face">
          <path d="M13.144 21.144A7.274 4.365 45 0 0 2.856 10.856a7.274 4.365 45 0 0 10.288 10.288" />
          <path d="m8.5 16.5-1-1" />
        </g>
      </g>
      <path d="M16.565 10.435 18.6 8.4a2.501 2.501 0 1 0 1.65-4.65 2.5 2.5 0 1 0-4.66 1.66l-2.024 2.025" />
      <path className="la-ham__fx-rim" d="M13.144 21.144A7.274 4.365 45 0 0 2.856 10.856a7.274 4.365 45 0 0 10.288 10.288" />
      <g mask={`url(#${id}-space)`}>
        <path className="la-ham__fx-slice" fill="currentColor" stroke="none" d="M13.144 21.144A7.274 4.365 45 0 0 2.856 10.856a7.274 4.365 45 0 0 10.288 10.288" />
      </g>
    </svg>
  )
}

export default HamIcon
