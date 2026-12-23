import { useId, type SVGProps } from 'react'

export interface Plug2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It is live: the plug sinks as a charge fills it, a spark crackles its way up between the prongs, and at their tips
// it bursts into a crown of lightning, before the charge drains away.
const css = `
.la-plug-2 .la-plug-2__fx-charge, .la-plug-2 .la-plug-2__fx-bead, .la-plug-2 .la-plug-2__fx-arc-a, .la-plug-2 .la-plug-2__fx-arc-b, .la-plug-2 .la-plug-2__fx-arc-c, .la-plug-2 .la-plug-2__fx-crown-a, .la-plug-2 .la-plug-2__fx-crown-b { opacity: 0; }
.la-plug-2:hover .la-plug-2__plug, .la-plug-2.la-on .la-plug-2__plug { animation: la-plug-2-plug 1.25s both; }
.la-plug-2:hover .la-plug-2__cord, .la-plug-2.la-on .la-plug-2__cord { animation: la-plug-2-cord 1.25s both; }
.la-plug-2:hover .la-plug-2__fx-charge, .la-plug-2.la-on .la-plug-2__fx-charge { animation: la-plug-2-charge 1.25s both; }
.la-plug-2:hover .la-plug-2__fx-arc-a, .la-plug-2.la-on .la-plug-2__fx-arc-a { animation: la-plug-2-arc-a 1.25s both; }
.la-plug-2:hover .la-plug-2__fx-arc-b, .la-plug-2.la-on .la-plug-2__fx-arc-b { animation: la-plug-2-arc-b 1.25s both; }
.la-plug-2:hover .la-plug-2__fx-arc-c, .la-plug-2.la-on .la-plug-2__fx-arc-c { animation: la-plug-2-arc-c 1.25s both; }
.la-plug-2:hover .la-plug-2__fx-crown-a, .la-plug-2.la-on .la-plug-2__fx-crown-a { animation: la-plug-2-crown-a 1.25s both; }
.la-plug-2:hover .la-plug-2__fx-crown-b, .la-plug-2.la-on .la-plug-2__fx-crown-b { animation: la-plug-2-crown-b 1.25s both; }
@keyframes la-plug-2-plug {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16%, 78% { transform: translateY(4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-plug-2-cord {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16%, 78% { stroke-dasharray: 1.05 2; stroke-dashoffset: -.8; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-plug-2-charge {
  0% { opacity: 0; transform: translateY(12px); animation-timing-function: steps(1, end); }
  12% { opacity: 1; transform: translateY(12px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%, 74% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { opacity: 1; transform: translateY(12px); animation-timing-function: steps(1, end); }
  91%, 100% { opacity: 0; transform: none; }
}
@keyframes la-plug-2-arc-a {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  30% { opacity: 1; animation-timing-function: steps(1, end); }
  35% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-plug-2-arc-b {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  35% { opacity: 1; animation-timing-function: steps(1, end); }
  40% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-plug-2-arc-c {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  40% { opacity: 1; animation-timing-function: steps(1, end); }
  45% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-plug-2-crown-a {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  45% { opacity: 1; animation-timing-function: steps(1, end); }
  52% { opacity: 0; animation-timing-function: steps(1, end); }
  59% { opacity: 1; animation-timing-function: steps(1, end); }
  66% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-plug-2-crown-b {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  52% { opacity: 1; animation-timing-function: steps(1, end); }
  59% { opacity: 0; animation-timing-function: steps(1, end); }
  66% { opacity: 1; animation-timing-function: steps(1, end); }
  73% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-plug-2 .la-plug-2__plug, .la-plug-2 .la-plug-2__cord, .la-plug-2 .la-plug-2__fx-charge, .la-plug-2 .la-plug-2__fx-arc-a, .la-plug-2 .la-plug-2__fx-arc-b, .la-plug-2 .la-plug-2__fx-arc-c, .la-plug-2 .la-plug-2__fx-crown-a, .la-plug-2 .la-plug-2__fx-crown-b { animation: none !important; } }
`

export function Plug2Icon({ size = 24, animate, className, ...props }: Plug2IconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const bodyId = `la-plug-2-body-${uid}`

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
      className={`la-plug-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={bodyId}>
          <path d="M6 11V8h12v3a6 6 0 1 1-12 0" />
        </clipPath>
      </defs>
      <path className="la-plug-2__cord" pathLength={1} d="M12 17v5" />
      <g className="la-plug-2__plug">
        <path d="M9 2v6" />
        <path d="M15 2v6" />
        <path d="M5 8h14" />
        <path d="M6 11V8h12v3a6 6 0 1 1-12 0" />
        {/* the charge filling the body */}
        <g clipPath={`url(#${bodyId})`}>
          <rect className="la-plug-2__fx-charge" x="5" y="7" width="14" height="11" fill="currentColor" stroke="none" />
        </g>
      </g>
      {/* the spark climbing between the prongs, and the lightning at their tips */}
      <path className="la-plug-2__fx-arc-a" strokeWidth={1.6} d="m9.5 9.4 2-1.4 1 2.4 2-1.4" />
      <path className="la-plug-2__fx-arc-b" strokeWidth={1.6} d="m9.5 7.4 2 1.4 1-2.4 2 1.4" />
      <path className="la-plug-2__fx-arc-c" strokeWidth={1.6} d="m9.5 6.4 2-1.4 1 2.4 2-1.4" />
      <path className="la-plug-2__fx-crown-a" strokeWidth={1.8} d="m12 6.8-1.3-2.2 2.6-.9L12 1.2M6 6.4 4.6 4.6l-.2-2.2-2.6-.7M18 6.4l1.4-1.8.2-2.2 2.6-.7" />
      <path className="la-plug-2__fx-crown-b" strokeWidth={1.8} d="m12 6.8 1.3-2.2-2.6-.9L12 1.2M6 6.4l-2.4-.6-.4-2-1.6-1.6M18 6.4l2.4-.6.4-2 1.6-1.6" />
    </svg>
  )
}

export default Plug2Icon
