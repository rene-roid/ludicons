import { type SVGProps, useId } from 'react'

export interface BrainOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A thought cut off: the slash pulls back and the brain heals; a thought runs round it, lighting up one lobe after
// another until the whole brain is solid with its folds cut out (like brain), but the slash strikes right through
// the bright idea; it hangs there cut in two, and goes dark from the middle out.
const css = `
.la-brain-off .la-brain-off__hole { transform: scale(0); }
.la-brain-off .la-brain-off__fx-br, .la-brain-off .la-brain-off__fx-mid, .la-brain-off .la-brain-off__fx-tl, .la-brain-off .la-brain-off__fx-lobe-a, .la-brain-off .la-brain-off__fx-lobe-b, .la-brain-off .la-brain-off__fx-lobe-c, .la-brain-off .la-brain-off__fx-lobe-d { opacity: 0; }
.la-brain-off .la-brain-off__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-brain-off:hover .la-brain-off__slash, .la-brain-off.la-on .la-brain-off__slash { animation: la-brain-off-slash 1.25s both; }
.la-brain-off:hover .la-brain-off__dip, .la-brain-off.la-on .la-brain-off__dip { animation: la-brain-off-dip 1.25s both; }
.la-brain-off:hover .la-brain-off__fx-br, .la-brain-off.la-on .la-brain-off__fx-br { animation: la-brain-off-br 1.25s both; }
.la-brain-off:hover .la-brain-off__fx-mid, .la-brain-off.la-on .la-brain-off__fx-mid { animation: la-brain-off-mid 1.25s both; }
.la-brain-off:hover .la-brain-off__fx-tl, .la-brain-off.la-on .la-brain-off__fx-tl { animation: la-brain-off-tl 1.25s both; }
.la-brain-off:hover .la-brain-off__line, .la-brain-off.la-on .la-brain-off__line { animation: la-brain-off-line 1.25s both; }
.la-brain-off:hover .la-brain-off__fx-lobe-a, .la-brain-off.la-on .la-brain-off__fx-lobe-a { animation: la-brain-off-lobe-a 1.25s both; }
.la-brain-off:hover .la-brain-off__fx-lobe-b, .la-brain-off.la-on .la-brain-off__fx-lobe-b { animation: la-brain-off-lobe-b 1.25s both; }
.la-brain-off:hover .la-brain-off__fx-lobe-c, .la-brain-off.la-on .la-brain-off__fx-lobe-c { animation: la-brain-off-lobe-c 1.25s both; }
.la-brain-off:hover .la-brain-off__fx-lobe-d, .la-brain-off.la-on .la-brain-off__fx-lobe-d { animation: la-brain-off-lobe-d 1.25s both; }
.la-brain-off:hover .la-brain-off__fold, .la-brain-off.la-on .la-brain-off__fold { animation: la-brain-off-fold 1.25s both; }
.la-brain-off:hover .la-brain-off__gap, .la-brain-off.la-on .la-brain-off__gap { animation: la-brain-off-gap 1.25s both; }
.la-brain-off:hover .la-brain-off__hole, .la-brain-off.la-on .la-brain-off__hole { animation: la-brain-off-hole 1.25s both; }
@keyframes la-brain-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  8.8% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  9.2% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  48% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  55.2%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-brain-off-dip {
  0%, 55.2% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58.8% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70.4%, 100% { transform: none; }
}
@keyframes la-brain-off-br {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.6% { opacity: 1; animation-timing-function: steps(1, end); }
  54.4%, 100% { opacity: 0; }
}
@keyframes la-brain-off-mid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6% { opacity: 1; animation-timing-function: steps(1, end); }
  33.6%, 100% { opacity: 0; }
}
@keyframes la-brain-off-tl {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7.6% { opacity: 1; animation-timing-function: steps(1, end); }
  51.2%, 100% { opacity: 0; }
}
@keyframes la-brain-off-line {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  33.6% { opacity: 0; animation-timing-function: steps(1, end); }
  76.8%, 100% { opacity: 1; }
}
@keyframes la-brain-off-lobe-a {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11.2% { opacity: 1; animation-timing-function: steps(1, end); }
  90.4%, 100% { opacity: 0; }
}
@keyframes la-brain-off-lobe-b {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  19.2% { opacity: 1; animation-timing-function: steps(1, end); }
  90.4%, 100% { opacity: 0; }
}
@keyframes la-brain-off-lobe-c {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  27.2% { opacity: 1; animation-timing-function: steps(1, end); }
  90.4%, 100% { opacity: 0; }
}
@keyframes la-brain-off-lobe-d {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  33.6% { opacity: 1; animation-timing-function: steps(1, end); }
  90.4%, 100% { opacity: 0; }
}
@keyframes la-brain-off-fold {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  33.6%, 100% { opacity: 1; }
}
@keyframes la-brain-off-gap {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  51.6%, 100% { opacity: 1; }
}
@keyframes la-brain-off-hole {
  0%, 74.4% { transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .6, 1); }
  90.4%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-brain-off .la-brain-off__slash, .la-brain-off .la-brain-off__dip, .la-brain-off .la-brain-off__fx-br, .la-brain-off .la-brain-off__fx-mid, .la-brain-off .la-brain-off__fx-tl, .la-brain-off .la-brain-off__line, .la-brain-off .la-brain-off__fx-lobe-a, .la-brain-off .la-brain-off__fx-lobe-b, .la-brain-off .la-brain-off__fx-lobe-c, .la-brain-off .la-brain-off__fx-lobe-d, .la-brain-off .la-brain-off__fold, .la-brain-off .la-brain-off__gap, .la-brain-off .la-brain-off__hole { animation: none !important; } }
`

export function BrainOffIcon({ size = 24, animate, className, ...props }: BrainOffIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const inkId = `la-brain-off-ink-${uid}`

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
      className={`la-brain-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={inkId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-brain-off__fold" stroke="#000" strokeWidth="1.8">
            <path d="M12 18.4V4.5" />
            <path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4" />
            <path strokeWidth="1.5" d="M7.6 7.2c-1.5.6-2.2 2-1.9 3.5M16.4 7.2c1.5.6 2.2 2 1.9 3.5M5.7 15c1.5-.5 3 .2 3.6 1.7M18.3 15c-1.5-.5-3 .2-3.6 1.7" />
          </g>
          <path className="la-brain-off__gap" stroke="#000" strokeWidth="5.4" d="m2 2 20 20" />
          <circle className="la-brain-off__hole" cx="12" cy="12" r="13" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-brain-off__dip">
        <g className="la-brain-off__line">
          <path d="M12 18v-6" />
          <path d="M12 5v1.344" />
          <path d="M9 13a4.17 4.17 0 0 0 2.166-1.5 4 4 0 0 0 .138-.196" />
        </g>
        <path d="M17.707 6.293A3 3 0 1 0 12 5a3 3 0 0 0-4.124-2.781" />
        <path d="M17.997 5.125a4 4 0 0 1 2.526 5.77" />
        <path d="M19.644 19.644A4 4 0 0 1 12 18a4 4 0 1 1-7.967-.517" />
        <path d="M20 10.536a4 4 0 0 1 1.533 5.34" />
        <path d="M3.477 10.895a4 4 0 0 1 1.876-5.542" />
        <path d="M6 18a4 4 0 0 1-2-7.464" />
        <path className="la-brain-off__fx-br" d="M18 18a4 4 0 0 0 2-7.465M19.967 17.482a4 4 0 1 1-7.967.517 4 4 0 1 1-7.967-.517" />
        <path className="la-brain-off__fx-mid" d="M12 18V5M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4" />
        <path className="la-brain-off__fx-tl" d="M17.707 6.294A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294M6.004 5.125a4 4 0 0 0-2.526 5.77" />
        <g mask={`url(#${inkId})`} stroke="none" fill="currentColor">
          <path className="la-brain-off__fx-lobe-a" d="M6 5a3 3 0 1 0 6 0a3 3 0 1 0 -6 0zM3 9a4 4 0 1 0 8 0a4 4 0 1 0 -8 0zM9 5 7 12h5V5z" />
          <path className="la-brain-off__fx-lobe-b" d="M12 5a3 3 0 1 0 6 0a3 3 0 1 0 -6 0zM13 9a4 4 0 1 0 8 0a4 4 0 1 0 -8 0zM12 5v7h5l-2-7z" />
          <path className="la-brain-off__fx-lobe-c" d="M14 14a4 4 0 1 0 8 0a4 4 0 1 0 -8 0zM12 18a4 4 0 1 0 8 0a4 4 0 1 0 -8 0zM12 12v6h5v-6z" />
          <path className="la-brain-off__fx-lobe-d" d="M2 14a4 4 0 1 0 8 0a4 4 0 1 0 -8 0zM4 18a4 4 0 1 0 8 0a4 4 0 1 0 -8 0zM7 12v6h5v-6z" />
        </g>
        <path className="la-brain-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default BrainOffIcon
