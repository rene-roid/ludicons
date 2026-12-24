import { type SVGProps, useId } from 'react'

export interface UnplugIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Disconnected: plug and socket are pushed together and the power spreads through both from where they meet; then
// they are pulled apart and it drains away into the two cords. While the halves move, their cords are stand-ins that
// change length.
const css = `
.la-unplug .la-unplug__fx-cord-a, .la-unplug .la-unplug__fx-cord-b, .la-unplug .la-unplug__fx-ink-a, .la-unplug .la-unplug__fx-ink-b { opacity: 0; }
.la-unplug:hover .la-unplug__plug, .la-unplug.la-on .la-unplug__plug { animation: la-unplug-plug 1.05s both; }
.la-unplug:hover .la-unplug__socket, .la-unplug.la-on .la-unplug__socket { animation: la-unplug-socket 1.05s both; }
.la-unplug:hover .la-unplug__cord, .la-unplug.la-on .la-unplug__cord { animation: la-unplug-cord 1.05s both; }
.la-unplug:hover .la-unplug__fx-cord-a, .la-unplug.la-on .la-unplug__fx-cord-a, .la-unplug:hover .la-unplug__fx-cord-b, .la-unplug.la-on .la-unplug__fx-cord-b { animation: la-unplug-fx-cord-a 1.05s both; }
.la-unplug:hover .la-unplug__fx-ink-a, .la-unplug.la-on .la-unplug__fx-ink-a { animation: la-unplug-fx-ink-a 1.05s both; }
.la-unplug:hover .la-unplug__fx-ink-b, .la-unplug.la-on .la-unplug__fx-ink-b { animation: la-unplug-fx-ink-b 1.05s both; }
@keyframes la-unplug-plug {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  18.1%, 45.71% { transform: translate(2.1px, -2.1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.95%, 66.67% { transform: translate(-1.1px, 1.1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33%, 100% { transform: none; }
}
@keyframes la-unplug-socket {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  18.1%, 45.71% { transform: translate(-2.1px, 2.1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.95%, 66.67% { transform: translate(1.1px, -1.1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33%, 100% { transform: none; }
}
@keyframes la-unplug-cord {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.1% { opacity: 0; animation-timing-function: steps(1, end); }
  93.43%, 100% { opacity: 1; }
}
@keyframes la-unplug-fx-cord-a {
  0% { opacity: 0; stroke-dasharray: .4286 2; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; stroke-dasharray: .4286 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  18.1%, 45.71% { opacity: 1; stroke-dasharray: .7286 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.95%, 66.67% { opacity: 1; stroke-dasharray: .2714 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33% { opacity: 1; stroke-dasharray: .4286 2; animation-timing-function: steps(1, end); }
  93.52%, 100% { opacity: 0; stroke-dasharray: .4286 2; }
}
@keyframes la-unplug-fx-ink-a {
  0% { opacity: 0; transform: translate(9.6px, -9.6px); animation-timing-function: steps(1, end); }
  15.24% { opacity: 1; transform: translate(9.6px, -9.6px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34.29%, 44.76% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  81.9% { opacity: 1; transform: translate(-9.6px, 9.6px); animation-timing-function: steps(1, end); }
  82%, 100% { opacity: 0; transform: translate(-9.6px, 9.6px); }
}
@keyframes la-unplug-fx-ink-b {
  0% { opacity: 0; transform: translate(-9.6px, 9.6px); animation-timing-function: steps(1, end); }
  15.24% { opacity: 1; transform: translate(-9.6px, 9.6px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34.29%, 44.76% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  81.9% { opacity: 1; transform: translate(9.6px, -9.6px); animation-timing-function: steps(1, end); }
  82%, 100% { opacity: 0; transform: translate(9.6px, -9.6px); }
}
@media (prefers-reduced-motion: reduce) { .la-unplug .la-unplug__plug, .la-unplug .la-unplug__socket, .la-unplug .la-unplug__cord, .la-unplug .la-unplug__fx-cord-a, .la-unplug .la-unplug__fx-cord-b, .la-unplug .la-unplug__fx-ink-a, .la-unplug .la-unplug__fx-ink-b { animation: none !important; } }
`

export function UnplugIcon({ size = 24, animate, className, ...props }: UnplugIconProps) {
  const id = `la-unplug-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      <defs>
        <clipPath id={`${id}-plug`}>
          <path d="M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z" />
        </clipPath>
        <clipPath id={`${id}-socket`}>
          <path d="m12 6 6 6 2.3-2.3a2.4 2.4 0 0 0 0-3.4l-2.6-2.6a2.4 2.4 0 0 0-3.4 0Z" />
        </clipPath>
      </defs>
      <path className="la-unplug__cord" d="m19 5 3-3" />
      <path className="la-unplug__cord" d="m2 22 3-3" />
      <path className="la-unplug__fx-cord-a" pathLength={1} d="m22 2-7 7" />
      <path className="la-unplug__fx-cord-b" pathLength={1} d="m2 22 7-7" />
      <g className="la-unplug__plug">
        <path d="M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z" />
        <path d="M7.5 13.5 10 11" />
        <path d="M10.5 16.5 13 14" />
        <g clipPath={`url(#${id}-plug)`}>
          <path className="la-unplug__fx-ink-a" fill="currentColor" stroke="none" d="m7.4 7 9.6 9.6-9.6 9.6-9.6-9.6z" />
        </g>
      </g>
      <g className="la-unplug__socket">
        <path d="m12 6 6 6 2.3-2.3a2.4 2.4 0 0 0 0-3.4l-2.6-2.6a2.4 2.4 0 0 0-3.4 0Z" />
        <g clipPath={`url(#${id}-socket)`}>
          <path className="la-unplug__fx-ink-b" fill="currentColor" stroke="none" d="m16.6-2.2 9.6 9.6-9.6 9.6L7 7.4z" />
        </g>
      </g>
    </svg>
  )
}

export default UnplugIcon
