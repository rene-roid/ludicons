import { type SVGProps, useId } from 'react'

export interface BoxesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Counting the stock: one, two, three, each box gives a hop as it is counted and turns solid, its edges white,
// until the whole stack is dark; then the count is cleared, first box first.
const css = `
.la-boxes .la-boxes__fx-ink-l, .la-boxes .la-boxes__fx-ink-r, .la-boxes .la-boxes__fx-ink-t { opacity: 0; }
.la-boxes:hover .la-boxes__right, .la-boxes.la-on .la-boxes__right { animation: la-boxes-right 1.2s both; }
.la-boxes:hover .la-boxes__left, .la-boxes.la-on .la-boxes__left { animation: la-boxes-left 1.2s both; }
.la-boxes:hover .la-boxes__top, .la-boxes.la-on .la-boxes__top { animation: la-boxes-top 1.2s both; }
.la-boxes:hover .la-boxes__fx-ink-l, .la-boxes.la-on .la-boxes__fx-ink-l { animation: la-boxes-ink-l 1.2s both; }
.la-boxes:hover .la-boxes__fx-ink-r, .la-boxes.la-on .la-boxes__fx-ink-r { animation: la-boxes-ink-r 1.2s both; }
.la-boxes:hover .la-boxes__fx-ink-t, .la-boxes.la-on .la-boxes__fx-ink-t { animation: la-boxes-ink-t 1.2s both; }
.la-boxes:hover .la-boxes__l, .la-boxes.la-on .la-boxes__l { animation: la-boxes-l 1.2s both; }
.la-boxes:hover .la-boxes__r, .la-boxes.la-on .la-boxes__r { animation: la-boxes-r 1.2s both; }
.la-boxes:hover .la-boxes__t, .la-boxes.la-on .la-boxes__t { animation: la-boxes-t 1.2s both; }
@keyframes la-boxes-right {
  0%, 17.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.67% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27.5%, 100% { transform: none; }
}
@keyframes la-boxes-left {
  0%, 2.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  6.67% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12.5%, 100% { transform: none; }
}
@keyframes la-boxes-top {
  0%, 32.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.67% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  42.5%, 100% { transform: none; }
}
@keyframes la-boxes-ink-l {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6.67% { opacity: 1; animation-timing-function: steps(1, end); }
  68.33%, 100% { opacity: 0; }
}
@keyframes la-boxes-ink-r {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  21.67% { opacity: 1; animation-timing-function: steps(1, end); }
  75%, 100% { opacity: 0; }
}
@keyframes la-boxes-ink-t {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  36.67% { opacity: 1; animation-timing-function: steps(1, end); }
  81.67%, 100% { opacity: 0; }
}
@keyframes la-boxes-l {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  6.67% { opacity: 0; animation-timing-function: steps(1, end); }
  68.33%, 100% { opacity: 1; }
}
@keyframes la-boxes-r {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  21.67% { opacity: 0; animation-timing-function: steps(1, end); }
  75%, 100% { opacity: 1; }
}
@keyframes la-boxes-t {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  36.67% { opacity: 0; animation-timing-function: steps(1, end); }
  81.67%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-boxes .la-boxes__right, .la-boxes .la-boxes__left, .la-boxes .la-boxes__top, .la-boxes .la-boxes__fx-ink-l, .la-boxes .la-boxes__fx-ink-r, .la-boxes .la-boxes__fx-ink-t, .la-boxes .la-boxes__l, .la-boxes .la-boxes__r, .la-boxes .la-boxes__t { animation: none !important; } }
`

export function BoxesIcon({ size = 24, animate, className, ...props }: BoxesIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const edgesId = `la-boxes-edges-${uid}`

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
      </defs>
      <g className="la-boxes__left">
        <path d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3z" />
        <g className="la-boxes__l">
          <path d="m7 16.5-4.74-2.85" />
          <path d="m7 16.5 5-3" />
          <path d="M7 16.5v5.17" />
        </g>
        <path className="la-boxes__fx-ink-l" mask={`url(#${edgesId})`} fill="currentColor" stroke="none" d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3z" />
      </g>
      <g className="la-boxes__right">
        <path d="M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5z" />
        <g className="la-boxes__r">
          <path d="m17 16.5-5-3" />
          <path d="m17 16.5 4.74-2.85" />
          <path d="M17 16.5v5.17" />
        </g>
        <path className="la-boxes__fx-ink-r" mask={`url(#${edgesId})`} fill="currentColor" stroke="none" d="M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5z" />
      </g>
      <g className="la-boxes__top">
        <path d="M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0z" />
        <g className="la-boxes__t">
          <path d="M12 8 7.26 5.15" />
          <path d="m12 8 4.74-2.85" />
          <path d="M12 13.5V8" />
        </g>
        <path className="la-boxes__fx-ink-t" mask={`url(#${edgesId})`} fill="currentColor" stroke="none" d="M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0z" />
      </g>
    </svg>
  )
}

export default BoxesIcon
