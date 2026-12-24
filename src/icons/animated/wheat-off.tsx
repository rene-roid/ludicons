import { type SVGProps, useId } from 'react'

export interface WheatOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No wheat: the slash pulls out and the ear ripens from the stem up as in wheat; then the slash is drawn through it
// and the colour runs out through the tip.
const css = `
.la-wheat-off .la-wheat-off__fx-whole, .la-wheat-off .la-wheat-off__fx-ink { opacity: 0; }
.la-wheat-off .la-wheat-off__fx-ripe { opacity: 0; transform: translate(-22px, 22px); }
.la-wheat-off:hover .la-wheat-off__slash, .la-wheat-off.la-on .la-wheat-off__slash { animation: la-wheat-off-slash 1.05s both; }
.la-wheat-off:hover .la-wheat-off__cut, .la-wheat-off.la-on .la-wheat-off__cut { animation: la-wheat-off-cut 1.05s both; }
.la-wheat-off:hover .la-wheat-off__parts, .la-wheat-off.la-on .la-wheat-off__parts { animation: la-wheat-off-parts 1.05s both; }
.la-wheat-off:hover .la-wheat-off__fx-whole, .la-wheat-off.la-on .la-wheat-off__fx-whole { animation: la-wheat-off-fx-whole 1.05s both; }
.la-wheat-off:hover .la-wheat-off__fx-ink, .la-wheat-off.la-on .la-wheat-off__fx-ink, .la-wheat-off:hover .la-wheat-off__fx-ripe, .la-wheat-off.la-on .la-wheat-off__fx-ripe { animation: la-wheat-off-fx-ink 1.05s both; }
@keyframes la-wheat-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  13.33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  13.43% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  46.67% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  57.14%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-wheat-off-cut {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  13.33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  13.43% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  46.67% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  57.14%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-wheat-off-parts {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  13.33% { opacity: 0; animation-timing-function: steps(1, end); }
  57.33%, 100% { opacity: 1; }
}
@keyframes la-wheat-off-fx-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  13.33% { opacity: 1; animation-timing-function: steps(1, end); }
  57.33%, 100% { opacity: 0; }
}
@keyframes la-wheat-off-fx-ink {
  0% { opacity: 0; transform: translate(-22px, 22px); animation-timing-function: steps(1, end); }
  9.52% { opacity: 1; transform: translate(-22px, 22px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  45.71%, 57.14% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  96.19% { opacity: 1; transform: translate(22px, -22px); animation-timing-function: steps(1, end); }
  96.29%, 100% { opacity: 0; transform: translate(22px, -22px); }
}
@media (prefers-reduced-motion: reduce) { .la-wheat-off .la-wheat-off__slash, .la-wheat-off .la-wheat-off__cut, .la-wheat-off .la-wheat-off__parts, .la-wheat-off .la-wheat-off__fx-whole, .la-wheat-off .la-wheat-off__fx-ink, .la-wheat-off .la-wheat-off__fx-ripe { animation: none !important; } }
`

export function WheatOffIcon({ size = 24, animate, className, ...props }: WheatOffIconProps) {
  const id = `la-wheat-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-wheat-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-ears`}>
          <path d="M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94" />
          <path d="M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94" />
          <path d="M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94" />
          <path d="M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4" />
          <path d="M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0" />
          <path d="M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0" />
          <path d="M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0" />
        </clipPath>
        <mask id={`${id}-gap`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <path className="la-wheat-off__cut" pathLength={1} stroke="#000" strokeWidth={3.6} strokeLinecap="butt" d="m3.24.76 20 20" />
        </mask>
        <clipPath id={`${id}-ripe`}>
          <path className="la-wheat-off__fx-ripe" d="M12-10 34 12 12 34-10 12z" />
        </clipPath>
        <mask id={`${id}-veins`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <g clipPath={`url(#${id}-ripe)`}>
            <path stroke="#000" strokeWidth={1.1} strokeLinecap="butt" d="M5 19 16 8M5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19M9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15M13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11M13 19l-1.53-1.53a3.5 3.5 0 0 0-4.94 0L5 19M17 15l-1.53-1.53a3.5 3.5 0 0 0-4.94 0L9 15M21 11l-1.53-1.53a3.5 3.5 0 0 0-4.94 0L13 11" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${id}-veins)`}>
      <g className="la-wheat-off__parts">
        <path d="m2 22 10-10" />
        <path d="m16 8-1.17 1.17" />
        <path d="M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94" />
        <path d="m8 8-.53.53a3.5 3.5 0 0 0 0 4.94L9 15l1.53-1.53c.55-.55.88-1.25.98-1.97" />
        <path d="M10.91 5.26c.15-.26.34-.51.56-.73L13 3l1.53 1.53a3.5 3.5 0 0 1 .28 4.62" />
        <path d="M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4" />
        <path d="M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0" />
        <path d="m16 16-.53.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 1.97-.98" />
        <path d="M18.74 13.09c.26-.15.51-.34.73-.56L21 11l-1.53-1.53a3.5 3.5 0 0 0-4.62-.28" />
      </g>
      <g mask={`url(#${id}-gap)`}>
        <g className="la-wheat-off__fx-whole">
          <path className="la-wheat-off__fx-whole-p" d="M2 22 16 8" />
          <path className="la-wheat-off__fx-whole-p" d="M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94" />
          <path className="la-wheat-off__fx-whole-p" d="M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94" />
          <path className="la-wheat-off__fx-whole-p" d="M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94" />
          <path className="la-wheat-off__fx-whole-p" d="M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4" />
          <path className="la-wheat-off__fx-whole-p" d="M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0" />
          <path className="la-wheat-off__fx-whole-p" d="M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0" />
          <path className="la-wheat-off__fx-whole-p" d="M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0" />
        </g>
        <g clipPath={`url(#${id}-ears)`}>
          <path className="la-wheat-off__fx-ink" fill="currentColor" stroke="none" d="M12-10 34 12 12 34-10 12z" />
        </g>
      </g>
      </g>
      <line className="la-wheat-off__slash" pathLength={1} x1="2" x2="22" y1="2" y2="22" />
    </svg>
  )
}

export default WheatOffIcon
