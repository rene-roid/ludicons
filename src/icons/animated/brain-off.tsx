import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BrainOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A thought cut off (like brain): the slash pulls back and the brain heals; an idea starts in the middle and
// spreads to both sides until the whole of it is lit, but the slash strikes through it, and it draws back in and is
// gone.
const css = `
.la-brain-off .la-brain-off__fx-br, .la-brain-off .la-brain-off__fx-mid, .la-brain-off .la-brain-off__fx-tl, .la-brain-off .la-brain-off__fx-gap, .la-brain-off .la-brain-off__fx-ink { opacity: 0; }
.la-brain-off .la-brain-off__fx-reach { transform: scale(0); }
.la-brain-off .la-brain-off__fx-reach { transform-box: view-box; transform-origin: 12px 12px; }
.la-brain-off:hover .la-brain-off__slash, .la-brain-off.la-on .la-brain-off__slash { animation: la-brain-off-slash 1.15s both; }
.la-brain-off:hover .la-brain-off__dip, .la-brain-off.la-on .la-brain-off__dip { animation: la-brain-off-dip 1.15s both; }
.la-brain-off:hover .la-brain-off__fx-br, .la-brain-off.la-on .la-brain-off__fx-br { animation: la-brain-off-br 1.15s both; }
.la-brain-off:hover .la-brain-off__fx-mid, .la-brain-off.la-on .la-brain-off__fx-mid { animation: la-brain-off-mid 1.15s both; }
.la-brain-off:hover .la-brain-off__fx-tl, .la-brain-off.la-on .la-brain-off__fx-tl { animation: la-brain-off-tl 1.15s both; }
.la-brain-off:hover .la-brain-off__fx-gap, .la-brain-off.la-on .la-brain-off__fx-gap { animation: la-brain-off-gap 1.15s both; }
.la-brain-off:hover .la-brain-off__fx-ink, .la-brain-off.la-on .la-brain-off__fx-ink { animation: la-brain-off-ink 1.15s both; }
.la-brain-off:hover .la-brain-off__fx-reach, .la-brain-off.la-on .la-brain-off__fx-reach { animation: la-brain-off-reach 1.15s both; }
@keyframes la-brain-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9.57% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  10% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  46.09% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53.91%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-brain-off-dip {
  0%, 53.91% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58.7% { transform: translateY(.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.3%, 100% { transform: none; }
}
@keyframes la-brain-off-br {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.91% { opacity: 1; animation-timing-function: steps(1, end); }
  52.61%, 100% { opacity: 0; }
}
@keyframes la-brain-off-mid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6.52% { opacity: 1; animation-timing-function: steps(1, end); }
  48.7%, 100% { opacity: 0; }
}
@keyframes la-brain-off-tl {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.26% { opacity: 1; animation-timing-function: steps(1, end); }
  49.13%, 100% { opacity: 0; }
}
@keyframes la-brain-off-gap {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  46.09% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53.91%, 90.43% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  90.87%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-brain-off-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.7% { opacity: 1; animation-timing-function: steps(1, end); }
  95.22%, 100% { opacity: 0; }
}
@keyframes la-brain-off-reach {
  0%, 9.57% { transform: scaleX(0); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  37.39%, 62.61% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  94.78%, 100% { transform: scaleX(0); }
}
@media (prefers-reduced-motion: reduce) { .la-brain-off .la-brain-off__slash, .la-brain-off .la-brain-off__dip, .la-brain-off .la-brain-off__fx-br, .la-brain-off .la-brain-off__fx-mid, .la-brain-off .la-brain-off__fx-tl, .la-brain-off .la-brain-off__fx-gap, .la-brain-off .la-brain-off__fx-ink, .la-brain-off .la-brain-off__fx-reach { animation: none !important; } }
`

export function BrainOffIcon({ size = 24, animate, className, ...props }: BrainOffIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const litId = `la-brain-off-lit-${uid}`
  const darkId = `la-brain-off-dark-${uid}`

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
        <mask id={litId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-brain-off__fx-reach" fill="#fff" stroke="none" d="M1 0h22v24H1z" />
          <g stroke="#000" strokeWidth={1.8}>
            <path d="M12 18.4V4.5" />
            <path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4" />
            <path strokeWidth={1.5} d="M7.6 7.2c-1.5.6-2.2 2-1.9 3.5M16.4 7.2c1.5.6 2.2 2 1.9 3.5M5.7 15c1.5-.5 3 .2 3.6 1.7M18.3 15c-1.5-.5-3 .2-3.6 1.7" />
          </g>
          <path className="la-brain-off__fx-gap" pathLength={1} stroke="#000" strokeWidth={5.4} d="m2 2 20 20" />
        </mask>
        <mask id={darkId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-brain-off__fx-reach" fill="#000" stroke="none" d="M1 0h22v24H1z" />
        </mask>
      </defs>
      <g className="la-brain-off__dip">
        <g mask={`url(#${darkId})`}>
          <path d="M12 18v-6" />
          <path d="M12 5v1.344" />
          <path d="M9 13a4.17 4.17 0 0 0 2.166-1.5 4 4 0 0 0 .138-.196" />
          <path className="la-brain-off__fx-mid" d="M12 18V5M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4" />
        </g>
        <path d="M17.707 6.293A3 3 0 1 0 12 5a3 3 0 0 0-4.124-2.781" />
        <path d="M17.997 5.125a4 4 0 0 1 2.526 5.77" />
        <path d="M19.644 19.644A4 4 0 0 1 12 18a4 4 0 1 1-7.967-.517" />
        <path d="M20 10.536a4 4 0 0 1 1.533 5.34" />
        <path d="M3.477 10.895a4 4 0 0 1 1.876-5.542" />
        <path d="M6 18a4 4 0 0 1-2-7.464" />
        <path className="la-brain-off__fx-br" d="M18 18a4 4 0 0 0 2-7.465M19.967 17.482a4 4 0 1 1-7.967.517 4 4 0 1 1-7.967-.517" />
        <path className="la-brain-off__fx-tl" d="M17.707 6.294A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294M6.004 5.125a4 4 0 0 0-2.526 5.77" />
        <g mask={`url(#${litId})`}>
          <path className="la-brain-off__fx-ink" fill="currentColor" stroke="none" d="M6 5a3 3 0 1 0 6 0a3 3 0 1 0-6 0zM3 9a4 4 0 1 0 8 0a4 4 0 1 0-8 0zM9 5 7 12h5V5zM12 5a3 3 0 1 0 6 0a3 3 0 1 0-6 0zM13 9a4 4 0 1 0 8 0a4 4 0 1 0-8 0zM12 5v7h5l-2-7zM14 14a4 4 0 1 0 8 0a4 4 0 1 0-8 0zM12 18a4 4 0 1 0 8 0a4 4 0 1 0-8 0zM12 12v6h5v-6zM2 14a4 4 0 1 0 8 0a4 4 0 1 0-8 0zM4 18a4 4 0 1 0 8 0a4 4 0 1 0-8 0zM7 12v6h5v-6z" />
        </g>
        <path className="la-brain-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default BrainOffIcon
