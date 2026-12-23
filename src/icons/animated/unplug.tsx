import type { SVGProps } from 'react'

export interface UnplugIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Power, then none: plug and socket are pushed together and light up solid with the current, then they are yanked
// apart, sparks jump out of the gap on both sides and the light goes out.
const css = `
.la-unplug .la-unplug__fx-cord-a, .la-unplug .la-unplug__fx-cord-b, .la-unplug .la-unplug__fx-power-a, .la-unplug .la-unplug__fx-power-b, .la-unplug .la-unplug__fx-bolt-a, .la-unplug .la-unplug__fx-bolt-b { opacity: 0; }
.la-unplug .la-unplug__fx-bolt-a, .la-unplug .la-unplug__fx-bolt-b { transform-box: fill-box; transform-origin: center; }
.la-unplug:hover .la-unplug__plug, .la-unplug.la-on .la-unplug__plug { animation: la-unplug-plug 1.2s both; }
.la-unplug:hover .la-unplug__socket, .la-unplug.la-on .la-unplug__socket { animation: la-unplug-socket 1.2s both; }
.la-unplug:hover .la-unplug__cord, .la-unplug.la-on .la-unplug__cord { animation: la-unplug-cord 1.2s both; }
.la-unplug:hover .la-unplug__fx-cord-a, .la-unplug.la-on .la-unplug__fx-cord-a { animation: la-unplug-cord-a 1.2s both; }
.la-unplug:hover .la-unplug__fx-cord-b, .la-unplug.la-on .la-unplug__fx-cord-b { animation: la-unplug-cord-a 1.2s both; }
.la-unplug:hover .la-unplug__fx-power-a, .la-unplug.la-on .la-unplug__fx-power-a { animation: la-unplug-power-a 1.2s both; }
.la-unplug:hover .la-unplug__fx-power-b, .la-unplug.la-on .la-unplug__fx-power-b { animation: la-unplug-power-a 1.2s both; }
.la-unplug:hover .la-unplug__fx-bolt-a, .la-unplug.la-on .la-unplug__fx-bolt-a { animation: la-unplug-bolt-a 1.2s both; }
.la-unplug:hover .la-unplug__fx-bolt-b, .la-unplug.la-on .la-unplug__fx-bolt-b { animation: la-unplug-bolt-b 1.2s both; }
@keyframes la-unplug-plug {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14%, 50% { transform: translate(2.1px, -2.1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59%, 72% { transform: translate(-1.1px, 1.1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-unplug-socket {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14%, 50% { transform: translate(-2.1px, 2.1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59%, 72% { transform: translate(1.1px, -1.1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-unplug-cord {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.1% { opacity: 0; animation-timing-function: steps(1, end); }
  90% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-unplug-cord-a {
  0% { opacity: 1; stroke-dasharray: 0.4286 2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14%, 50% { opacity: 1; stroke-dasharray: 0.7286 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59%, 72% { opacity: 1; stroke-dasharray: 0.2714 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { opacity: 1; stroke-dasharray: 0.4286 2; animation-timing-function: steps(1, end); }
  90.1%, 100% { opacity: 0; stroke-dasharray: .4286 2; }
}
@keyframes la-unplug-power-a {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14% { opacity: 1; animation-timing-function: steps(1, end); }
  52% { opacity: 0; animation-timing-function: steps(1, end); }
  56% { opacity: 1; animation-timing-function: steps(1, end); }
  60% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-unplug-bolt-a {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  52% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68% { opacity: 1; transform: translate(-4.6px, -4.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78% { opacity: 1; transform: translate(-5.75px, -5.75px) scale(.4); animation-timing-function: steps(1, end); }
  78.1%, 100% { opacity: 0; transform: translate(-5.75px, -5.75px) scale(.4); }
}
@keyframes la-unplug-bolt-b {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  52% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68% { opacity: 1; transform: translate(4.6px, 4.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78% { opacity: 1; transform: translate(5.75px, 5.75px) scale(.4); animation-timing-function: steps(1, end); }
  78.1%, 100% { opacity: 0; transform: translate(5.75px, 5.75px) scale(.4); }
}
@media (prefers-reduced-motion: reduce) { .la-unplug .la-unplug__plug, .la-unplug .la-unplug__socket, .la-unplug .la-unplug__cord, .la-unplug .la-unplug__fx-cord-a, .la-unplug .la-unplug__fx-cord-b, .la-unplug .la-unplug__fx-power-a, .la-unplug .la-unplug__fx-power-b, .la-unplug .la-unplug__fx-bolt-a, .la-unplug .la-unplug__fx-bolt-b { animation: none !important; } }
`

export function UnplugIcon({ size = 24, animate, className, ...props }: UnplugIconProps) {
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
      className={`la-unplug${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-unplug__cord" d="m19 5 3-3" />
      <path className="la-unplug__cord" d="m2 22 3-3" />
      <path className="la-unplug__fx-cord-a" pathLength={1} d="m22 2-7 7" />
      <path className="la-unplug__fx-cord-b" pathLength={1} d="m2 22 7-7" />
      <g className="la-unplug__plug">
        <path d="M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z" />
        <path d="M7.5 13.5 10 11" />
        <path d="M10.5 16.5 13 14" />
        <path className="la-unplug__fx-power-a" fill="currentColor" d="M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z" />
      </g>
      <g className="la-unplug__socket">
        <path d="m12 6 6 6 2.3-2.3a2.4 2.4 0 0 0 0-3.4l-2.6-2.6a2.4 2.4 0 0 0-3.4 0Z" />
        <path className="la-unplug__fx-power-b" fill="currentColor" d="m12 6 6 6 2.3-2.3a2.4 2.4 0 0 0 0-3.4l-2.6-2.6a2.4 2.4 0 0 0-3.4 0Z" />
      </g>
      {/* the sparks */}
      <path className="la-unplug__fx-bolt-a" fill="currentColor" stroke="none" d="M11.4 4.4 6 9.8h3.1L7.6 14.6 13 9.2H9.9z" />
      <path className="la-unplug__fx-bolt-b" fill="currentColor" stroke="none" d="M16.4 9.4 11 14.8h3.1l-1.5 4.8 5.4-5.4h-3.1z" />
    </svg>
  )
}

export default UnplugIcon
