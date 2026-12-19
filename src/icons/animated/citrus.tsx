import type { SVGProps } from 'react'

export interface CitrusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Squeezed: the half slice is squeezed from its two ends, so it gives along its cut face and its rind bulges out,
// and two drops of juice squirt out of the cut into the empty corner, arcing over and falling away as they shrink;
// the slice is let go and eases back into shape. The squeeze scales along the cut (the diagonal through the wheel's
// centre, 14 10) and across it; the drops ride arcs with offset-path, starting 2.5u off the cut face.
const css = `
.la-citrus .la-citrus__slice { transform-box: view-box; transform-origin: 14px 10px; }
.la-citrus .la-citrus__fx-drop-a, .la-citrus .la-citrus__fx-drop-b { offset-rotate: auto; offset-anchor: 0 0; transform-box: view-box; transform-origin: 0 0; transform: scale(0); }
.la-citrus .la-citrus__fx-drop-a { offset-path: path('M16.2 8.2Q19.6 3.4 21 7.6'); }
.la-citrus .la-citrus__fx-drop-b { offset-path: path('M13.6 5.8Q15.2 1.8 18.2 3.6'); }
.la-citrus:hover .la-citrus__slice, .la-citrus.la-on .la-citrus__slice { animation: la-citrus-squeeze 1.1s both; }
.la-citrus:hover .la-citrus__fx-drop-a, .la-citrus.la-on .la-citrus__fx-drop-a { animation: la-citrus-drop 1.1s both, la-citrus-fly 1.1s both; }
.la-citrus:hover .la-citrus__fx-drop-b, .la-citrus.la-on .la-citrus__fx-drop-b { animation: la-citrus-drop 1.1s 70ms both, la-citrus-fly 1.1s 70ms both; }
@keyframes la-citrus-squeeze {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  26%, 40% { transform: rotate(-45deg) scale(1.08, .86) rotate(45deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  72%, 100% { transform: none; }
}
@keyframes la-citrus-drop {
  0%, 22% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28%, 44% { transform: none; animation-timing-function: ease-in; }
  58%, 100% { transform: scale(0); }
}
@keyframes la-citrus-fly {
  0%, 22% { offset-distance: 0%; animation-timing-function: cubic-bezier(.25, .6, .45, 1); }
  58%, 100% { offset-distance: 100%; }
}
@media (prefers-reduced-motion: reduce) { .la-citrus .la-citrus__slice, .la-citrus .la-citrus__fx-drop-a, .la-citrus .la-citrus__fx-drop-b { animation: none !important; } }
`

export function CitrusIcon({ size = 24, animate, className, ...props }: CitrusIconProps) {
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
      className={`la-citrus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-citrus__slice">
        <path d="M21.66 17.67a1.08 1.08 0 0 1-.04 1.6A12 12 0 0 1 4.73 2.38a1.1 1.1 0 0 1 1.61-.04z" />
        <path d="M19.65 15.66A8 8 0 0 1 8.35 4.34" />
        <path d="m14 10-5.5 5.5" />
        <path d="M14 17.85V10H6.15" />
      </g>
      {/* drops of juice: only exist while they fly */}
      <path className="la-citrus__fx-drop-a" fill="currentColor" stroke="none" d="M-2.2 0C-.7-1.4 1.4-1.5 1.4 0C1.4 1.5-.7 1.4-2.2 0Z" />
      <path className="la-citrus__fx-drop-b" fill="currentColor" stroke="none" d="M-2.2 0C-.7-1.4 1.4-1.5 1.4 0C1.4 1.5-.7 1.4-2.2 0Z" />
    </svg>
  )
}

export default CitrusIcon
