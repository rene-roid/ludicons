import type { SVGProps } from 'react'

export interface MonitorDotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A notification with weight: the dot drops out of its corner, bounces once off the floor of the screen, knocking the monitor down a pixel, and
// lands back in its notch, tipping the screen over on its stand.
const css = `
.la-monitor-dot__screen { transform-box: view-box; transform-origin: 12px 17px; }
.la-monitor-dot:hover .la-monitor-dot__screen, .la-monitor-dot.la-on .la-monitor-dot__screen { animation: la-monitor-dot-tip 1.1s both; }
.la-monitor-dot:hover .la-monitor-dot__set, .la-monitor-dot.la-on .la-monitor-dot__set { animation: la-monitor-dot-give 1.1s steps(1, end) both; }
.la-monitor-dot:hover .la-monitor-dot__across, .la-monitor-dot.la-on .la-monitor-dot__across { animation: la-monitor-dot-across 1.1s both; }
.la-monitor-dot:hover .la-monitor-dot__dot, .la-monitor-dot.la-on .la-monitor-dot__dot { animation: la-monitor-dot-bounce 1.1s both; }
@keyframes la-monitor-dot-tip {
  0%, 63% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70%, 74% { transform: rotate(4.5deg); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@keyframes la-monitor-dot-give {
  0% { transform: none; }
  32% { transform: translateY(1px); }
  41%, 100% { transform: none; }
}
@keyframes la-monitor-dot-across {
  0%, 5% { transform: none; animation-timing-function: linear; }
  33% { transform: translateX(-4px); animation-timing-function: linear; }
  54%, 100% { transform: none; }
}
@keyframes la-monitor-dot-bounce {
  0%, 5% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  32%, 35% { transform: translateY(6px); animation-timing-function: cubic-bezier(.3, .4, .6, 1); }
  54% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  63%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-dot .la-monitor-dot__screen, .la-monitor-dot .la-monitor-dot__set, .la-monitor-dot .la-monitor-dot__across, .la-monitor-dot .la-monitor-dot__dot { animation: none !important; } }
`

export function MonitorDotIcon({ size = 24, animate, className, ...props }: MonitorDotIconProps) {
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
      className={`la-monitor-dot${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-monitor-dot__set">
        <g className="la-monitor-dot__screen">
          <path d="M22 12.307V15a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8.693" />
          <g className="la-monitor-dot__across">
            <circle className="la-monitor-dot__dot" cx="19" cy="6" r="3" />
          </g>
        </g>
        <path d="M12 17v4" />
        <path d="M8 21h8" />
      </g>
    </svg>
  )
}

export default MonitorDotIcon
