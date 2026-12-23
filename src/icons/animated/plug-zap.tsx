import type { SVGProps } from 'react'

export interface PlugZapIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Charge, then zap: the bolt is sucked down into the plug, which fills up solid and leans forward, and fires it back
// out as a fat flashing bolt whose kick knocks the empty plug back.
const css = `
.la-plug-zap .la-plug-zap__fx-full, .la-plug-zap .la-plug-zap__fx-big { opacity: 0; }
.la-plug-zap:hover .la-plug-zap__plug, .la-plug-zap.la-on .la-plug-zap__plug { animation: la-plug-zap-plug 1.1s both; }
.la-plug-zap:hover .la-plug-zap__fx-full, .la-plug-zap.la-on .la-plug-zap__fx-full { animation: la-plug-zap-full 1.1s both; }
.la-plug-zap:hover .la-plug-zap__bolt, .la-plug-zap.la-on .la-plug-zap__bolt { animation: la-plug-zap-bolt 1.1s both; }
.la-plug-zap:hover .la-plug-zap__fx-big, .la-plug-zap.la-on .la-plug-zap__fx-big { animation: la-plug-zap-big 1.1s both; }
@keyframes la-plug-zap-plug {
  0%, 22% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { transform: translate(1.2px, -1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47% { transform: translate(-.9px, .9px); animation-timing-function: linear; }
  58% { transform: translate(-.9px, .9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-plug-zap-full {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  20% { opacity: 1; animation-timing-function: steps(1, end); }
  47%, 100% { opacity: 0; }
}
@keyframes la-plug-zap-bolt {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  21% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-plug-zap-big {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  47% { opacity: 1; animation-timing-function: steps(1, end); }
  54% { opacity: 0; animation-timing-function: steps(1, end); }
  61% { opacity: 1; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-plug-zap .la-plug-zap__plug, .la-plug-zap .la-plug-zap__fx-full, .la-plug-zap .la-plug-zap__bolt, .la-plug-zap .la-plug-zap__fx-big { animation: none !important; } }
`

export function PlugZapIcon({ size = 24, animate, className, ...props }: PlugZapIconProps) {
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
      className={`la-plug-zap${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-plug-zap__plug">
        <path d="M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z" />
        <path d="m2 22 3-3" />
        <path d="M7.5 13.5 10 11" />
        <path d="M10.5 16.5 13 14" />
        <path className="la-plug-zap__fx-full" fill="currentColor" d="M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z" />
      </g>
      <path className="la-plug-zap__bolt" pathLength={1} d="m18 3-4 4h6l-4 4" />
      {/* the bolt it fires */}
      <path className="la-plug-zap__fx-big" fill="currentColor" strokeWidth={1.5} d="M19.6 1.4 12.6 7.6h4.2l-1.6 4.6 7.2-6.4h-4.4z" />
    </svg>
  )
}

export default PlugZapIcon
