import { type SVGProps, useId } from 'react'

export interface CannabisOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The slash pulls back into its corner and the leaf heals behind it, ink rises out of the stem into every fingertip as
// in cannabis, and the slash comes down through it again and the ink runs out through the tips.
const css = `
.la-cannabis-off .la-cannabis-off__fx-ink { opacity: 0; }
.la-cannabis-off .la-cannabis-off__rise, .la-cannabis-off .la-cannabis-off__empty { transform-box: view-box; transform-origin: 12px 18px; }
.la-cannabis-off .la-cannabis-off__fx-heal, .la-cannabis-off .la-cannabis-off__fx-whole { opacity: 0; }
.la-cannabis-off:hover .la-cannabis-off__slash, .la-cannabis-off.la-on .la-cannabis-off__slash { animation: la-cannabis-off-slash 1.1s both; }
.la-cannabis-off:hover .la-cannabis-off__fx-whole, .la-cannabis-off.la-on .la-cannabis-off__fx-whole { animation: la-cannabis-off-fx-whole 1.1s both; }
.la-cannabis-off:hover .la-cannabis-off__fx-heal, .la-cannabis-off.la-on .la-cannabis-off__fx-heal { animation: la-cannabis-off-fx-heal 1.1s both; }
.la-cannabis-off:hover .la-cannabis-off__cut, .la-cannabis-off.la-on .la-cannabis-off__cut { animation: la-cannabis-off-cut 1.1s both; }
.la-cannabis-off:hover .la-cannabis-off__fx-ink, .la-cannabis-off.la-on .la-cannabis-off__fx-ink { animation: la-cannabis-off-fx-ink 1.1s both; }
.la-cannabis-off:hover .la-cannabis-off__rise, .la-cannabis-off.la-on .la-cannabis-off__rise { animation: la-cannabis-off-rise 1.1s both; }
.la-cannabis-off:hover .la-cannabis-off__empty, .la-cannabis-off.la-on .la-cannabis-off__empty { animation: la-cannabis-off-empty 1.1s both; }
@keyframes la-cannabis-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  13.64% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  13.73% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  50.91% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  66.36%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-cannabis-off-fx-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  66.36%, 100% { opacity: 0; }
}
@keyframes la-cannabis-off-fx-heal {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  13.64%, 50.91% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  66.36%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; }
}
@keyframes la-cannabis-off-cut {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  13.64% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  50.91% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  66.36%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-cannabis-off-fx-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97.27%, 100% { opacity: 0; }
}
@keyframes la-cannabis-off-rise {
  0%, 11.82% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  45.45%, 100% { transform: none; }
}
@keyframes la-cannabis-off-empty {
  0%, 59.09% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  96.36%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cannabis-off .la-cannabis-off__slash, .la-cannabis-off .la-cannabis-off__fx-whole, .la-cannabis-off .la-cannabis-off__fx-heal, .la-cannabis-off .la-cannabis-off__cut, .la-cannabis-off .la-cannabis-off__fx-ink, .la-cannabis-off .la-cannabis-off__rise, .la-cannabis-off .la-cannabis-off__empty { animation: none !important; } }
`

export function CannabisOffIcon({ size = 24, animate, className, ...props }: CannabisOffIconProps) {
  const id = `la-cannabis-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-cannabis-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-healed`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-cannabis-off__fx-heal" pathLength={1} stroke="#fff" strokeWidth="9" strokeLinecap="butt" d="m2 2 20 20" />
        </mask>
        <mask id={`${id}-sap`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle className="la-cannabis-off__rise" cx="12" cy="18" r="17" fill="#fff" stroke="none" />
          <circle className="la-cannabis-off__empty" cx="12" cy="18" r="17" fill="#000" stroke="none" />
          <path className="la-cannabis-off__cut" pathLength={1} stroke="#000" strokeWidth="5.6" d="m2 2 20 20" />
        </mask>
      </defs>
      <path d="M12 22v-4c1.5 1.5 3.5 3 6 3 0-1.5-.5-3.5-2-5" />
      <path d="M13.988 8.327C13.902 6.054 13.365 3.82 12 2a9.3 9.3 0 0 0-1.445 2.9" />
      <path d="M17.375 11.725C18.882 10.53 21 7.841 21 6c-2.324 0-5.08 1.296-6.662 2.684" />
      <path d="M21.024 15.378A15 15 0 0 0 22 15c-.426-1.279-2.67-2.557-4.25-2.907" />
      <path d="M6.995 6.992C5.714 6.4 4.29 6 3 6c0 2 2.5 5 4 6-1.5 0-4.5 1.5-5 3 3.5 1.5 6 1 6 1-1.5 1.5-2 3.5-2 5 2.5 0 4.5-1.5 6-3" />
      <g className="la-cannabis-off__fx-whole" mask={`url(#${id}-healed)`}>
        <path className="la-cannabis-off__fx-whole-leaf" d="M7 12c-1.5 0-4.5 1.5-5 3 3.5 1.5 6 1 6 1-1.5 1.5-2 3.5-2 5 2.5 0 4.5-1.5 6-3 1.5 1.5 3.5 3 6 3 0-1.5-.5-3.5-2-5 0 0 2.5.5 6-1-.5-1.5-3.5-3-5-3 1.5-1 4-4 4-6-2.5 0-5.5 1.5-7 3 0-2.5-.5-5-2-7-1.5 2-2 4.5-2 7-1.5-1.5-4.5-3-7-3 0 2 2.5 5 4 6" />
      </g>
      <g mask={`url(#${id}-sap)`}>
        <path className="la-cannabis-off__fx-ink" fill="currentColor" stroke="none" d="M7 12c-1.5 0-4.5 1.5-5 3 3.5 1.5 6 1 6 1-1.5 1.5-2 3.5-2 5 2.5 0 4.5-1.5 6-3 1.5 1.5 3.5 3 6 3 0-1.5-.5-3.5-2-5 0 0 2.5.5 6-1-.5-1.5-3.5-3-5-3 1.5-1 4-4 4-6-2.5 0-5.5 1.5-7 3 0-2.5-.5-5-2-7-1.5 2-2 4.5-2 7-1.5-1.5-4.5-3-7-3 0 2 2.5 5 4 6" />
      </g>
      <path className="la-cannabis-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default CannabisOffIcon
