import { type SVGProps, useId } from 'react'

export interface BrainCogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thinking hard: the cog clacks round notch by notch and every notch lights up the next lobe of the brain, clockwise,
// until the whole brain is running hot, solid, with the cog whirring in the middle and steam blowing out of both
// ears; then it cools down.
const css = `
.la-brain-cog { overflow: visible; }
.la-brain-cog .la-brain-cog__cog { transform-box: view-box; transform-origin: 12px 12px; }
.la-brain-cog .la-brain-cog__fx-tl { opacity: 0; }
.la-brain-cog .la-brain-cog__fx-tr { opacity: 0; }
.la-brain-cog .la-brain-cog__fx-br { opacity: 0; }
.la-brain-cog .la-brain-cog__fx-bl { opacity: 0; }
.la-brain-cog .la-brain-cog__fx-steam-l { opacity: 0; }
.la-brain-cog .la-brain-cog__fx-steam-r { opacity: 0; }
.la-brain-cog .la-brain-cog__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-brain-cog:hover .la-brain-cog__cog, .la-brain-cog.la-on .la-brain-cog__cog { animation: la-brain-cog-turn 1.3s both; }
.la-brain-cog:hover .la-brain-cog__fx-tl, .la-brain-cog.la-on .la-brain-cog__fx-tl { animation: la-brain-cog-tl 1.3s steps(1, end) both; }
.la-brain-cog:hover .la-brain-cog__fx-tr, .la-brain-cog.la-on .la-brain-cog__fx-tr { animation: la-brain-cog-tr 1.3s steps(1, end) both; }
.la-brain-cog:hover .la-brain-cog__fx-br, .la-brain-cog.la-on .la-brain-cog__fx-br { animation: la-brain-cog-br 1.3s steps(1, end) both; }
.la-brain-cog:hover .la-brain-cog__fx-bl, .la-brain-cog.la-on .la-brain-cog__fx-bl { animation: la-brain-cog-bl 1.3s steps(1, end) both; }
.la-brain-cog:hover .la-brain-cog__hole, .la-brain-cog.la-on .la-brain-cog__hole { animation: la-brain-cog-hole 1.3s both; }
.la-brain-cog:hover .la-brain-cog__fx-steam-l, .la-brain-cog.la-on .la-brain-cog__fx-steam-l { animation: la-brain-cog-sl 1.3s both; }
.la-brain-cog:hover .la-brain-cog__fx-steam-r, .la-brain-cog.la-on .la-brain-cog__fx-steam-r { animation: la-brain-cog-sr 1.3s both; }
@keyframes la-brain-cog-turn {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10% { transform: rotate(45deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20% { transform: rotate(90deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.23% { transform: rotate(135deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.46% { transform: rotate(180deg); animation-timing-function: cubic-bezier(.3, .2, .3, 1); }
  90.77% { transform: rotate(540deg); animation-timing-function: steps(1, end); }
  91.54%, 100% { transform: none; }
}
@keyframes la-brain-cog-tl {
  0% { opacity: 0; }
  1.54% { opacity: 1; }
  10.77% { opacity: 0; }
  39.23% { opacity: 1; }
  90% { opacity: 0; }
}
@keyframes la-brain-cog-tr {
  0% { opacity: 0; }
  10.77% { opacity: 1; }
  20.77% { opacity: 0; }
  39.23% { opacity: 1; }
  90% { opacity: 0; }
}
@keyframes la-brain-cog-br {
  0% { opacity: 0; }
  20.77% { opacity: 1; }
  30% { opacity: 0; }
  39.23% { opacity: 1; }
  90% { opacity: 0; }
}
@keyframes la-brain-cog-bl {
  0% { opacity: 0; }
  30% { opacity: 1; }
  39.23% { opacity: 0; }
  39.23% { opacity: 1; }
  90% { opacity: 0; }
}
@keyframes la-brain-cog-hole {
  0%, 76.15% { transform: scale(.45); animation-timing-function: cubic-bezier(.3, 0, .6, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-brain-cog-sl {
  0% { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  43.08% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .9; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.62% { opacity: 1; transform: translateX(-1.5px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67.69% { opacity: 1; transform: translateX(-3px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  67.77%, 100% { opacity: 0; transform: translateX(-3px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; }
}
@keyframes la-brain-cog-sr {
  0% { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  43.08% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .9; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.62% { opacity: 1; transform: translateX(1.5px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67.69% { opacity: 1; transform: translateX(3px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  67.77%, 100% { opacity: 0; transform: translateX(3px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; }
}
@media (prefers-reduced-motion: reduce) { .la-brain-cog .la-brain-cog__cog, .la-brain-cog .la-brain-cog__fx-tl, .la-brain-cog .la-brain-cog__fx-tr, .la-brain-cog .la-brain-cog__fx-br, .la-brain-cog .la-brain-cog__fx-bl, .la-brain-cog .la-brain-cog__hole, .la-brain-cog .la-brain-cog__fx-steam-l, .la-brain-cog .la-brain-cog__fx-steam-r { animation: none !important; } }
`

export function BrainCogIcon({ size = 24, animate, className, ...props }: BrainCogIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const inkId = `la-brain-cog-ink-${uid}`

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
      className={`la-brain-cog${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={inkId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-brain-cog__hole" cx="12" cy="12" r="13" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-brain-cog__cog">
        <path d="m10.852 14.772-.383.923" />
        <path d="m10.852 9.228-.383-.923" />
        <path d="m13.148 14.772.382.924" />
        <path d="m13.53 8.305-.382.923" />
        <path d="m14.772 10.852.923-.383" />
        <path d="m14.772 13.148.923.383" />
        <path d="m9.228 10.852-.923-.383" />
        <path d="m9.228 13.148-.923.383" />
        <circle cx="12" cy="12" r="3" />
      </g>
      <path d="M17.997 5.125a4 4 0 0 1 2.526 5.77" />
      <path d="M18 18a4 4 0 0 0 2-7.464" />
      <path d="M4.033 17.483A4 4 0 0 0 11.46 20c.184-.31.896-.31 1.076 0a4 4 0 0 0 7.43-2.517" />
      <path d="M6 18a4 4 0 0 1-2-7.464" />
      <path d="M6.002 5.125a4 4 0 0 0-2.525 5.77" />
      <path d="M6.293 6.294a3 3 0 0 1-.287-1.098l-.004-.07a3 3 0 0 1 5.968-.543c.05.02.057.01.059 0a3 3 0 0 1 5.968.542l-.004.071a3 3 0 0 1-.287 1.098" />
      <g mask={`url(#${inkId})`} stroke="none" fill="currentColor">
        <path className="la-brain-cog__fx-tl" d="M6 5a3 3 0 1 0 6 0a3 3 0 1 0 -6 0zM3 9a4 4 0 1 0 8 0a4 4 0 1 0 -8 0zM9 5 7 12h5V5z" />
        <path className="la-brain-cog__fx-tr" d="M12 5a3 3 0 1 0 6 0a3 3 0 1 0 -6 0zM13 9a4 4 0 1 0 8 0a4 4 0 1 0 -8 0zM12 5v7h5l-2-7z" />
        <path className="la-brain-cog__fx-br" d="M14 14a4 4 0 1 0 8 0a4 4 0 1 0 -8 0zM12 18a4 4 0 1 0 8 0a4 4 0 1 0 -8 0zM12 12v6h5v-6z" />
        <path className="la-brain-cog__fx-bl" d="M2 14a4 4 0 1 0 8 0a4 4 0 1 0 -8 0zM4 18a4 4 0 1 0 8 0a4 4 0 1 0 -8 0zM7 12v6h5v-6z" />
      </g>
      <path className="la-brain-cog__fx-steam-l" pathLength={1} d="M-.4 12.6c-1.4 0-1.6-2-3-2s-1.6 2-3 2" />
      <path className="la-brain-cog__fx-steam-r" pathLength={1} d="M24.4 12.6c1.4 0 1.6-2 3-2s1.6 2 3 2" />
    </svg>
  )
}

export default BrainCogIcon
