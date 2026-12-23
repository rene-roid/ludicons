import { useId, type SVGProps } from 'react'

export interface BadgeTurkishLiraIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The badge is made of metal: its rim floods inward until it is a solid seal, something happens on it in
// the bare metal, a gleam runs across it, and it opens up again from the middle.
// On this one the lira sign is engraved stroke by stroke, like the face of a coin, and it twinkles: ka-ching.
const css = `
.la-badge-turkish-lira .la-badge-turkish-lira__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge-turkish-lira .la-badge-turkish-lira__fx-ink { opacity: 0; }
.la-badge-turkish-lira .la-badge-turkish-lira__fx-twinkle { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-badge-turkish-lira .la-badge-turkish-lira__fx-cut-1, .la-badge-turkish-lira .la-badge-turkish-lira__fx-cut-2, .la-badge-turkish-lira .la-badge-turkish-lira__fx-gleam { opacity: 0; }
.la-badge-turkish-lira:hover .la-badge-turkish-lira__hole, .la-badge-turkish-lira.la-on .la-badge-turkish-lira__hole { animation: la-badge-turkish-lira-hole 1.3s both; }
.la-badge-turkish-lira:hover .la-badge-turkish-lira__fx-ink, .la-badge-turkish-lira.la-on .la-badge-turkish-lira__fx-ink { animation: la-badge-turkish-lira-ink 1.3s both; }
.la-badge-turkish-lira:hover .la-badge-turkish-lira__fx-cut-1, .la-badge-turkish-lira.la-on .la-badge-turkish-lira__fx-cut-1 { animation: la-badge-turkish-lira-cut-1 1.3s both; }
.la-badge-turkish-lira:hover .la-badge-turkish-lira__fx-cut-2, .la-badge-turkish-lira.la-on .la-badge-turkish-lira__fx-cut-2 { animation: la-badge-turkish-lira-cut-2 1.3s both; }
.la-badge-turkish-lira:hover .la-badge-turkish-lira__fx-gleam, .la-badge-turkish-lira.la-on .la-badge-turkish-lira__fx-gleam { animation: la-badge-turkish-lira-gleam 1.3s both; }
.la-badge-turkish-lira:hover .la-badge-turkish-lira__fx-twinkle, .la-badge-turkish-lira.la-on .la-badge-turkish-lira__fx-twinkle { animation: la-badge-turkish-lira-twinkle 1.3s both; }
@keyframes la-badge-turkish-lira-hole {
  0% { transform: scale(1); animation-timing-function: cubic-bezier(.3, 0, .7, .7); }
  13% { transform: scale(0); animation-timing-function: steps(1, end); }
  82% { transform: scale(.32); animation-timing-function: cubic-bezier(.3, .5, .7, 1); }
  93% { transform: scale(1); }
  100% { transform: scale(1); }
}
@keyframes la-badge-turkish-lira-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; animation-timing-function: steps(1, end); }
  93.1% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-badge-turkish-lira-cut-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  15% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.8% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-badge-turkish-lira-cut-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  36.3% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-badge-turkish-lira-gleam {
  0% { opacity: 1; transform: translate(-22px, 0); }
  50% { opacity: 1; transform: translate(-22px, 0); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  72% { opacity: 1; transform: translate(22px, 0); }
  100% { opacity: 1; transform: translate(22px, 0); }
}
@keyframes la-badge-turkish-lira-twinkle {
  0% { opacity: 0; transform: scale(.3) rotate(-45deg); animation-timing-function: steps(1, end); }
  60% { opacity: 1; transform: scale(.3) rotate(-45deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69% { opacity: 1; transform: none; animation-timing-function: linear; }
  75% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83% { opacity: 0; transform: scale(.3) rotate(45deg); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(.3) rotate(45deg); }
}
@media (prefers-reduced-motion: reduce) { .la-badge-turkish-lira .la-badge-turkish-lira__hole, .la-badge-turkish-lira .la-badge-turkish-lira__fx-ink, .la-badge-turkish-lira .la-badge-turkish-lira__fx-cut-1, .la-badge-turkish-lira .la-badge-turkish-lira__fx-cut-2, .la-badge-turkish-lira .la-badge-turkish-lira__fx-gleam, .la-badge-turkish-lira .la-badge-turkish-lira__fx-twinkle { animation: none !important; } }
`

export function BadgeTurkishLiraIcon({ size = 24, animate, className, ...props }: BadgeTurkishLiraIconProps) {
  const id = `la-badge-turkish-lira-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-badge-turkish-lira${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-badge-turkish-lira__fx-cut-1" pathLength={1} d="M11 7v10a5 5 0 0 0 5-5" />
            <path className="la-badge-turkish-lira__fx-cut-2" pathLength={1} d="m15 8-6 3" />
            <path className="la-badge-turkish-lira__fx-gleam" strokeLinecap="butt" strokeWidth={2.4} d="M5 25 19 -1" />
            <path className="la-badge-turkish-lira__hole" fill="#000" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-badge-turkish-lira__hole" fill="#fff" stroke="#fff" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
        </mask>
      </defs>
      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
      <g mask={`url(#${id}-bare)`}>
        <path d="M11 7v10a5 5 0 0 0 5-5" />
        <path d="m15 8-6 3" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-badge-turkish-lira__fx-ink" fill="currentColor" stroke="none" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
      </g>
      <path className="la-badge-turkish-lira__fx-twinkle" fill="currentColor" stroke="none" d="M21.2.3Q21.45 2.55 23.8 2.8 21.45 3.05 21.2 5.3 20.95 3.05 18.6 2.8 20.95 2.55 21.2.3Z" />
    </svg>
  )
}

export default BadgeTurkishLiraIcon
