import { type SVGProps, useId } from 'react'

export interface MouthOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hush: the slash draws back and the lips are whole again and open to speak, as in mouth; then the slash comes
// down and they close. The gaps have their own fillers, which grow out of the lines that are really there.
const css = `
.la-mouth-off .la-mouth-off__lips, .la-mouth-off .la-mouth-off__fx-throat { transform-box: view-box; transform-origin: 12px 12.4px; }
.la-mouth-off .la-mouth-off__fx-throat, .la-mouth-off .la-mouth-off__fx-gap-1, .la-mouth-off .la-mouth-off__fx-gap-2 { opacity: 0; }
.la-mouth-off:hover .la-mouth-off__lips, .la-mouth-off.la-on .la-mouth-off__lips { animation: la-mouth-off-lips 1.04s both; }
.la-mouth-off:hover .la-mouth-off__fx-throat, .la-mouth-off.la-on .la-mouth-off__fx-throat { animation: la-mouth-off-throat 1.04s both; }
.la-mouth-off:hover .la-mouth-off__slash, .la-mouth-off.la-on .la-mouth-off__slash { animation: la-mouth-off-slash 1.04s both; }
.la-mouth-off:hover .la-mouth-off__fx-gap-1, .la-mouth-off.la-on .la-mouth-off__fx-gap-1 { animation: la-mouth-off-gap-1 1.04s both; }
.la-mouth-off:hover .la-mouth-off__fx-gap-2, .la-mouth-off.la-on .la-mouth-off__fx-gap-2 { animation: la-mouth-off-gap-2 1.04s both; }
@keyframes la-mouth-off-lips {
  0% { transform: none; stroke-width: 2px; animation-timing-function: linear; }
  18.27% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.31% { transform: scaleY(1.288); stroke-width: 1.73px; animation-timing-function: linear; }
  48.08% { transform: scaleY(1.288); stroke-width: 1.73px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.35%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-mouth-off-throat {
  0% { opacity: 0; transform: scaleY(.02); animation-timing-function: steps(1, end); }
  18.37% { opacity: 1; transform: scaleY(.02); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.31% { opacity: 1; transform: scaleY(0.9); animation-timing-function: linear; }
  48.08% { opacity: 1; transform: scaleY(0.9); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.35% { opacity: 1; transform: scaleY(.02); animation-timing-function: steps(1, end); }
  66.44%, 100% { opacity: 0; transform: scaleY(.02); }
}
@keyframes la-mouth-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.23% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: steps(1, end); }
  19.33% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: steps(1, end); }
  61.54% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  83.65%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-mouth-off-gap-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: steps(1, end); }
  11.54% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.12% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  65.38% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.96% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: steps(1, end); }
  76.06%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; }
}
@keyframes la-mouth-off-gap-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: steps(1, end); }
  3.85% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.35% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  70.19% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.73% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: steps(1, end); }
  81.83%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; }
}
@media (prefers-reduced-motion: reduce) { .la-mouth-off .la-mouth-off__lips, .la-mouth-off .la-mouth-off__fx-throat, .la-mouth-off .la-mouth-off__slash, .la-mouth-off .la-mouth-off__fx-gap-1, .la-mouth-off .la-mouth-off__fx-gap-2 { animation: none !important; } }
`

export function MouthOffIcon({ size = 24, animate, className, ...props }: MouthOffIconProps) {
  const id = `la-mouth-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-mouth-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-teeth`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" >
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-mouth-off__fx-throat" fill="#000" stroke="none" d="M6.6 10.6C10 11.2 14 11.2 17.4 10.6C15.8 8.9 14 8.3 12 8.3S8.2 8.9 6.6 10.6z" />
        </mask>
      </defs>
      <path d="M2 12a50.5 50.5 0 0 0 10.99.99" />
      <path d="M21 11a1 1 0 0 1 1 1 51 51 0 0 1-3.734.61" />
      <path className="la-mouth-off__fx-gap-1" pathLength={1} d="M12.99 12.99a50.5 50.5 0 0 0 5.276-.38" />
      <g mask={`url(#${id}-teeth)`}>
        <path className="la-mouth-off__fx-throat" fill="currentColor" stroke="none" d="M2 12C6 9 9 8 12 8S18 9 22 12C18.5 15.6 15 17.4 12 17.4S5.5 15.6 2 12z" />
      </g>
      <g className="la-mouth-off__lips">
        <path d="M13.074 7.417a2.6 2.6 0 0 1 2.989.099c1.829 1.36 3.053 2.076 5.479 3.644a1 1 0 0 1 .308 1.368 11.6 11.6 0 0 1-1.617 2.05" />
        <path d="M7.695 7.695c-1.7 1.247-2.92 1.967-5.238 3.464a1 1 0 0 0-.307 1.369 11.6 11.6 0 0 0 14.766 4.388" />
        <path className="la-mouth-off__fx-gap-1" pathLength={1} d="M7.695 7.695l.242-.179a2.62 2.62 0 0 1 3.373.208 1 1 0 0 0 1.38 0q.18-.17.384-.307" />
        <path className="la-mouth-off__fx-gap-2" pathLength={1} d="M20.233 14.578a11.6 11.6 0 0 1-3.317 2.338" />
      </g>
      <path className="la-mouth-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default MouthOffIcon
