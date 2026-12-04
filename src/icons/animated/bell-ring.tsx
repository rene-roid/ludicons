import type { SVGProps } from 'react'

export interface BellRingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rung: yanked to one side, the bell swings hard from the top of its dome and the clapper trails behind it, knocking each side, while the swings die away. Each time the mouth swings out to a side, that side's sound wave is knocked out again: pulled in toward the bell and thrown back out past its place.
const css = `
.la-bell-ring .la-bell-ring__swing { transform-box: view-box; transform-origin: 12px 3px; }
.la-bell-ring .la-bell-ring__clapper { transform-box: view-box; transform-origin: 12px 5px; }
.la-bell-ring:hover .la-bell-ring__swing, .la-bell-ring.la-on .la-bell-ring__swing { animation: la-bell-ring-swing 1s both; }
.la-bell-ring:hover .la-bell-ring__clapper, .la-bell-ring.la-on .la-bell-ring__clapper { animation: la-bell-ring-clapper 1s linear both; }
.la-bell-ring .la-bell-ring__wave-l, .la-bell-ring .la-bell-ring__wave-r { transform-box: view-box; transform-origin: 12px 8px; }
.la-bell-ring:hover .la-bell-ring__wave-l, .la-bell-ring.la-on .la-bell-ring__wave-l { animation: la-bell-ring-wave-l 1s both; }
.la-bell-ring:hover .la-bell-ring__wave-r, .la-bell-ring.la-on .la-bell-ring__wave-r { animation: la-bell-ring-wave-r 1s both; }
@keyframes la-bell-ring-wave-l {
  0% { transform: none; opacity: 1; animation-timing-function: ease-in; }
  32.5% { transform: none; opacity: 1; animation-timing-function: ease-in; }
  37% { transform: scale(0.84); opacity: 0.3; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46% { transform: scale(1.06); opacity: 1; animation-timing-function: ease-in-out; }
  55.5% { transform: none; opacity: 1; animation-timing-function: ease-in; }
  60% { transform: scale(0.9); opacity: 0.58; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69% { transform: scale(1.04); opacity: 1; animation-timing-function: ease-in-out; }
  80%, 100% { transform: none; opacity: 1; }
}
@keyframes la-bell-ring-wave-r {
  0% { transform: none; opacity: 1; animation-timing-function: ease-in; }
  44.5% { transform: none; opacity: 1; animation-timing-function: ease-in; }
  49% { transform: scale(0.86); opacity: 0.41; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58% { transform: scale(1.05); opacity: 1; animation-timing-function: ease-in-out; }
  66% { transform: none; opacity: 1; animation-timing-function: ease-in; }
  70.5% { transform: scale(0.94); opacity: 0.72; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  79.5% { transform: scale(1.02); opacity: 1; animation-timing-function: ease-in-out; }
  90.5%, 100% { transform: none; opacity: 1; }
}
@keyframes la-bell-ring-swing {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20% { transform: rotate(-10deg); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  33% { transform: rotate(10deg); animation-timing-function: ease-in-out; }
  45.5% { transform: rotate(-7.5deg); animation-timing-function: ease-in-out; }
  57% { transform: rotate(5deg); animation-timing-function: ease-in-out; }
  67.5% { transform: rotate(-3deg); animation-timing-function: ease-in-out; }
  77% { transform: rotate(1.4deg); animation-timing-function: ease-in-out; }
  86%, 100% { transform: none; }
}
@keyframes la-bell-ring-clapper {
  0% { transform: none; }
  3.5% { transform: rotate(1.21deg); }
  7% { transform: rotate(4.08deg); }
  10.5% { transform: rotate(6.87deg); }
  14% { transform: rotate(7.78deg); }
  17.5% { transform: rotate(7.11deg); }
  21% { transform: rotate(4.1deg); }
  24.5% { transform: rotate(-6.19deg); }
  28% { transform: rotate(-11.87deg); }
  31.5% { transform: rotate(-12.44deg); }
  35% { transform: rotate(-9.98deg); }
  38.5% { transform: rotate(6.18deg); }
  42% { transform: rotate(12.03deg); }
  45.5% { transform: rotate(11.84deg); }
  49% { transform: rotate(4.84deg); }
  52.5% { transform: rotate(-9.13deg); }
  56% { transform: rotate(-11.19deg); }
  59.5% { transform: rotate(-7.31deg); }
  63% { transform: rotate(4.77deg); }
  66.5% { transform: rotate(9.16deg); }
  70% { transform: rotate(5.73deg); }
  73.5% { transform: rotate(-2.81deg); }
  77% { transform: rotate(-5.93deg); }
  80.5% { transform: rotate(-2.81deg); }
  84% { transform: rotate(1.39deg); }
  87.5% { transform: rotate(1.82deg); }
  91% { transform: rotate(0.71deg); }
  94.5% { transform: none; }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bell-ring .la-bell-ring__swing, .la-bell-ring .la-bell-ring__clapper, .la-bell-ring .la-bell-ring__wave-l, .la-bell-ring .la-bell-ring__wave-r { animation: none !important; } }
`

export function BellRingIcon({ size = 24, animate, className, ...props }: BellRingIconProps) {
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
      className={`la-bell-ring${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bell-ring__swing">
        <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
        <path className="la-bell-ring__clapper" d="M10.268 21a2 2 0 0 0 3.464 0" />
      </g>
      <path className="la-bell-ring__wave-r" d="M22 8c0-2.3-.8-4.3-2-6" />
      <path className="la-bell-ring__wave-l" d="M4 2C2.8 3.7 2 5.7 2 8" />
    </svg>
  )
}

export default BellRingIcon
