import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BoxesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Stocked: one, two, three, each box fills up from the bottom until the whole stack is solid with its edges in
// white; then they empty again in the same order.
const css = `
.la-boxes .la-boxes__fx-ink-l, .la-boxes .la-boxes__fx-ink-r, .la-boxes .la-boxes__fx-ink-t { opacity: 0; }
.la-boxes:hover .la-boxes__level-l, .la-boxes.la-on .la-boxes__level-l { animation: la-boxes-level-l 1.15s both; }
.la-boxes:hover .la-boxes__level-r, .la-boxes.la-on .la-boxes__level-r { animation: la-boxes-level-r 1.15s both; }
.la-boxes:hover .la-boxes__level-t, .la-boxes.la-on .la-boxes__level-t { animation: la-boxes-level-t 1.15s both; }
.la-boxes:hover .la-boxes__fx-ink-l, .la-boxes.la-on .la-boxes__fx-ink-l { animation: la-boxes-ink-l 1.15s both; }
.la-boxes:hover .la-boxes__fx-ink-r, .la-boxes.la-on .la-boxes__fx-ink-r { animation: la-boxes-ink-r 1.15s both; }
.la-boxes:hover .la-boxes__fx-ink-t, .la-boxes.la-on .la-boxes__fx-ink-t { animation: la-boxes-ink-t 1.15s both; }
@keyframes la-boxes-level-l {
  0%, 1.74% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  20.87%, 53.91% { transform: translateY(-13px); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  78.26%, 100% { transform: none; }
}
@keyframes la-boxes-level-r {
  0%, 12.17% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  31.3%, 61.74% { transform: translateY(-13px); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  86.09%, 100% { transform: none; }
}
@keyframes la-boxes-level-t {
  0%, 22.61% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  41.74%, 69.57% { transform: translateY(-13px); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  93.91%, 100% { transform: none; }
}
@keyframes la-boxes-ink-l {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.74% { opacity: 1; animation-timing-function: steps(1, end); }
  78.26%, 100% { opacity: 0; }
}
@keyframes la-boxes-ink-r {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12.17% { opacity: 1; animation-timing-function: steps(1, end); }
  86.09%, 100% { opacity: 0; }
}
@keyframes la-boxes-ink-t {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  22.61% { opacity: 1; animation-timing-function: steps(1, end); }
  93.91%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-boxes .la-boxes__level-l, .la-boxes .la-boxes__level-r, .la-boxes .la-boxes__level-t, .la-boxes .la-boxes__fx-ink-l, .la-boxes .la-boxes__fx-ink-r, .la-boxes .la-boxes__fx-ink-t { animation: none !important; } }
`

export function BoxesIcon({ size = 24, animate, className, ...props }: BoxesIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const edgesId = `la-boxes-edges-${uid}`
  const drylId = `la-boxes-dryl-${uid}`
  const wetlId = `la-boxes-wetl-${uid}`
  const dryrId = `la-boxes-dryr-${uid}`
  const wetrId = `la-boxes-wetr-${uid}`
  const drytId = `la-boxes-dryt-${uid}`
  const wettId = `la-boxes-wett-${uid}`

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
      className={`la-boxes${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={edgesId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path stroke="#000" strokeWidth="1.5" d="M7 21v-4.5L3 14.1M7 16.5l4.3-2.6M17 21v-4.5l4-2.4M17 16.5l-4.3-2.6M12 12.7V8L8 5.6M12 8l4-2.4" />
        </mask>
        <clipPath id={drylId}>
          <path className="la-boxes__level-l" d="M0-4h24V22.8H0z" />
        </clipPath>
        <clipPath id={wetlId}>
          <path className="la-boxes__level-l" d="M0 22.8h24v14H0z" />
        </clipPath>
        <clipPath id={dryrId}>
          <path className="la-boxes__level-r" d="M0-4h24V22.8H0z" />
        </clipPath>
        <clipPath id={wetrId}>
          <path className="la-boxes__level-r" d="M0 22.8h24v14H0z" />
        </clipPath>
        <clipPath id={drytId}>
          <path className="la-boxes__level-t" d="M0-4h24V14.8H0z" />
        </clipPath>
        <clipPath id={wettId}>
          <path className="la-boxes__level-t" d="M0 14.8h24v14H0z" />
        </clipPath>
      </defs>
      <path d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3z" />
      <g clipPath={`url(#${drylId})`}>
        <path d="m7 16.5-4.74-2.85" />
        <path d="m7 16.5 5-3" />
        <path d="M7 16.5v5.17" />
      </g>
      <g clipPath={`url(#${wetlId})`}>
        <path className="la-boxes__fx-ink-l" mask={`url(#${edgesId})`} fill="currentColor" stroke="none" d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3z" />
      </g>
      <path d="M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5z" />
      <g clipPath={`url(#${dryrId})`}>
        <path d="m17 16.5-5-3" />
        <path d="m17 16.5 4.74-2.85" />
        <path d="M17 16.5v5.17" />
      </g>
      <g clipPath={`url(#${wetrId})`}>
        <path className="la-boxes__fx-ink-r" mask={`url(#${edgesId})`} fill="currentColor" stroke="none" d="M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5z" />
      </g>
      <path d="M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0z" />
      <g clipPath={`url(#${drytId})`}>
        <path d="M12 8 7.26 5.15" />
        <path d="m12 8 4.74-2.85" />
        <path d="M12 13.5V8" />
      </g>
      <g clipPath={`url(#${wettId})`}>
        <path className="la-boxes__fx-ink-t" mask={`url(#${edgesId})`} fill="currentColor" stroke="none" d="M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0z" />
      </g>
    </svg>
  )
}

export default BoxesIcon
