import type { SVGProps } from 'react'

export interface CookieIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Chomp: the crumbs fly back into the bite and the bite closes, so the cookie is whole; it is tipped back as if
// drawn toward a mouth, then a bite is chomped out of its edge in one go: the cookie jerks down and forward, the
// crumbs spray out of the hole, and it eases back to rest. The whole cookie is an __fx circle (Lucide's outline is
// that circle with the bite cut out) swapped in with steps, so there is never a sliver of half a bite.
const css = `
.la-cookie__cookie { transform-box: view-box; transform-origin: 12px 12px; }
.la-cookie__fx-whole { opacity: 0; }
.la-cookie:hover .la-cookie__cookie, .la-cookie.la-on .la-cookie__cookie { animation: la-cookie-chomp 1.15s both; }
.la-cookie:hover .la-cookie__outline, .la-cookie.la-on .la-cookie__outline { animation: la-cookie-bitten 1.15s steps(1, end) both; }
.la-cookie:hover .la-cookie__fx-whole, .la-cookie.la-on .la-cookie__fx-whole { animation: la-cookie-whole 1.15s steps(1, end) both; }
.la-cookie:hover .la-cookie__crumb-a, .la-cookie.la-on .la-cookie__crumb-a { animation: la-cookie-crumb-a 1.15s both, la-cookie-bitten 1.15s steps(1, end) both; }
.la-cookie:hover .la-cookie__crumb-b, .la-cookie.la-on .la-cookie__crumb-b { animation: la-cookie-crumb-b 1.15s both, la-cookie-bitten 1.15s steps(1, end) both; }
.la-cookie:hover .la-cookie__crumb-c, .la-cookie.la-on .la-cookie__crumb-c { animation: la-cookie-crumb-c 1.15s both, la-cookie-bitten 1.15s steps(1, end) both; }
@keyframes la-cookie-chomp {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  14% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  38% { transform: translate(.5px, -.5px) rotate(-12deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43% { transform: translate(-.8px, .8px) rotate(5deg); animation-timing-function: cubic-bezier(.25, .8, .35, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-cookie-bitten {
  0%, 12% { opacity: 1; }
  12.1%, 42% { opacity: 0; }
  42.1%, 100% { opacity: 1; }
}
@keyframes la-cookie-whole {
  0%, 12% { opacity: 0; }
  12.1%, 42% { opacity: 1; }
  42.1%, 100% { opacity: 0; }
}
@keyframes la-cookie-crumb-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  12%, 42% { transform: translate(-.6px, 1.4px); animation-timing-function: cubic-bezier(.15, .8, .3, 1); }
  62%, 100% { transform: none; }
}
@keyframes la-cookie-crumb-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  12%, 42% { transform: translate(-.9px, .8px); animation-timing-function: cubic-bezier(.15, .8, .3, 1); }
  66%, 100% { transform: none; }
}
@keyframes la-cookie-crumb-c {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  12%, 42% { transform: translate(-1.4px, .6px); animation-timing-function: cubic-bezier(.15, .8, .3, 1); }
  64%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cookie .la-cookie__cookie, .la-cookie .la-cookie__outline, .la-cookie .la-cookie__fx-whole, .la-cookie .la-cookie__crumb-a, .la-cookie .la-cookie__crumb-b, .la-cookie .la-cookie__crumb-c { animation: none !important; } }
`

export function CookieIcon({ size = 24, animate, className, ...props }: CookieIconProps) {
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
      className={`la-cookie${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-cookie__cookie">
        <path className="la-cookie__outline" d="M11.496 2c.324-.016.558.292.529.615a4 4 0 0 0 4.235 4.368.713.713 0 0 1 .758.757 4 4 0 0 0 4.366 4.237c.323-.03.63.204.614.527a10 10 0 0 1-2.915 6.566A1 1 0 1 1 4.93 4.918 10 10 0 0 1 11.496 2" />
        <circle className="la-cookie__fx-whole" cx="12" cy="12" r="10" />
        <path d="M11 17h.01" />
        <path d="M12 12h.01" />
        <path d="M16 16h.01" />
        <path d="M7 14h.01" />
        <path d="M9 8h.01" />
        <path className="la-cookie__crumb-a" d="M16 3h.01" />
        <path className="la-cookie__crumb-b" d="M21 4h.01" />
        <path className="la-cookie__crumb-c" d="M21 8h.01" />
      </g>
    </svg>
  )
}

export default CookieIcon
