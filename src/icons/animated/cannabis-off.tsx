import { type SVGProps, useId } from 'react'

export interface CannabisOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Not allowed: the slash pulls out, the healed leaf turns solid, shuts its fingers up behind the middle one and
// fans them out again like a hand of cards, and just as the last ones reach their place the slash strikes across
// it, knocks it down and it drains to its cut-up self.
const css = `
.la-cannabis-off .la-cannabis-off__fx-top { opacity: 0; transform-box: view-box; transform-origin: 12px 16px; }
.la-cannabis-off .la-cannabis-off__fx-r1 { opacity: 0; transform-box: view-box; transform-origin: 12px 16px; }
.la-cannabis-off .la-cannabis-off__fx-r2 { opacity: 0; transform-box: view-box; transform-origin: 12px 16px; }
.la-cannabis-off .la-cannabis-off__fx-r3 { opacity: 0; transform-box: view-box; transform-origin: 12px 16px; }
.la-cannabis-off .la-cannabis-off__fx-l1 { opacity: 0; transform-box: view-box; transform-origin: 12px 16px; }
.la-cannabis-off .la-cannabis-off__fx-l2 { opacity: 0; transform-box: view-box; transform-origin: 12px 16px; }
.la-cannabis-off .la-cannabis-off__fx-l3 { opacity: 0; transform-box: view-box; transform-origin: 12px 16px; }
.la-cannabis-off .la-cannabis-off__fx-stem { opacity: 0; }
.la-cannabis-off .la-cannabis-off__fx-full { opacity: 0; }
.la-cannabis-off:hover .la-cannabis-off__jolt, .la-cannabis-off.la-on .la-cannabis-off__jolt { animation: la-cannabis-off-jolt 1.2s both; }
.la-cannabis-off:hover .la-cannabis-off__leaf, .la-cannabis-off.la-on .la-cannabis-off__leaf { animation: la-cannabis-off-leaf 1.2s both; }
.la-cannabis-off:hover .la-cannabis-off__fx-top, .la-cannabis-off.la-on .la-cannabis-off__fx-top { animation: la-cannabis-off-fx-top 1.2s both; }
.la-cannabis-off:hover .la-cannabis-off__fx-r1, .la-cannabis-off.la-on .la-cannabis-off__fx-r1 { animation: la-cannabis-off-fx-r1 1.2s both; }
.la-cannabis-off:hover .la-cannabis-off__fx-r2, .la-cannabis-off.la-on .la-cannabis-off__fx-r2 { animation: la-cannabis-off-fx-r2 1.2s both; }
.la-cannabis-off:hover .la-cannabis-off__fx-r3, .la-cannabis-off.la-on .la-cannabis-off__fx-r3 { animation: la-cannabis-off-fx-r3 1.2s both; }
.la-cannabis-off:hover .la-cannabis-off__fx-l1, .la-cannabis-off.la-on .la-cannabis-off__fx-l1 { animation: la-cannabis-off-fx-l1 1.2s both; }
.la-cannabis-off:hover .la-cannabis-off__fx-l2, .la-cannabis-off.la-on .la-cannabis-off__fx-l2 { animation: la-cannabis-off-fx-l2 1.2s both; }
.la-cannabis-off:hover .la-cannabis-off__fx-l3, .la-cannabis-off.la-on .la-cannabis-off__fx-l3 { animation: la-cannabis-off-fx-l3 1.2s both; }
.la-cannabis-off:hover .la-cannabis-off__fx-stem, .la-cannabis-off.la-on .la-cannabis-off__fx-stem { animation: la-cannabis-off-fx-stem 1.2s both; }
.la-cannabis-off:hover .la-cannabis-off__fx-full, .la-cannabis-off.la-on .la-cannabis-off__fx-full { animation: la-cannabis-off-fx-full 1.2s both; }
.la-cannabis-off:hover .la-cannabis-off__slash, .la-cannabis-off.la-on .la-cannabis-off__slash { animation: la-cannabis-off-slash 1.2s both; }
@keyframes la-cannabis-off-jolt {
  0% { transform: none; animation-timing-function: steps(1, end); }
  68.33% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.5% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { transform: none; }
  100% { transform: none; }
}
@keyframes la-cannabis-off-leaf {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10% { opacity: 0; animation-timing-function: steps(1, end); }
  68.33% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-cannabis-off-fx-top {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  10% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  68.33% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-cannabis-off-fx-r1 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  10% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25.83% { opacity: 1; transform: rotate(-42deg); animation-timing-function: steps(1, end); }
  32.5% { opacity: 1; transform: rotate(-42deg); animation-timing-function: cubic-bezier(.3, .3, .5, 1); }
  42.19% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  68.33% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-cannabis-off-fx-r2 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  10% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25.83% { opacity: 1; transform: rotate(-84deg); animation-timing-function: steps(1, end); }
  32.5% { opacity: 1; transform: rotate(-84deg); animation-timing-function: cubic-bezier(.3, .3, .5, 1); }
  51.88% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  68.33% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-cannabis-off-fx-r3 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  10% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25.83% { opacity: 1; transform: rotate(-130deg); animation-timing-function: steps(1, end); }
  32.5% { opacity: 1; transform: rotate(-130deg); animation-timing-function: cubic-bezier(.3, .3, .5, 1); }
  62.5% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  68.33% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-cannabis-off-fx-l1 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  10% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25.83% { opacity: 1; transform: rotate(42deg); animation-timing-function: steps(1, end); }
  32.5% { opacity: 1; transform: rotate(42deg); animation-timing-function: cubic-bezier(.3, .3, .5, 1); }
  42.19% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  68.33% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-cannabis-off-fx-l2 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  10% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25.83% { opacity: 1; transform: rotate(84deg); animation-timing-function: steps(1, end); }
  32.5% { opacity: 1; transform: rotate(84deg); animation-timing-function: cubic-bezier(.3, .3, .5, 1); }
  51.88% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  68.33% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-cannabis-off-fx-l3 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  10% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25.83% { opacity: 1; transform: rotate(130deg); animation-timing-function: steps(1, end); }
  32.5% { opacity: 1; transform: rotate(130deg); animation-timing-function: cubic-bezier(.3, .3, .5, 1); }
  62.5% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  68.33% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-cannabis-off-fx-stem {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10% { opacity: 1; animation-timing-function: steps(1, end); }
  68.33% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-cannabis-off-fx-full {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  68.33% { opacity: 1; animation-timing-function: steps(1, end); }
  80% { opacity: 1; animation-timing-function: ease-out; }
  95% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-cannabis-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  10% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: steps(1, end); }
  10.08% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: steps(1, end); }
  61.67% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68.33% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
  100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-cannabis-off .la-cannabis-off__jolt, .la-cannabis-off .la-cannabis-off__leaf, .la-cannabis-off .la-cannabis-off__fx-top, .la-cannabis-off .la-cannabis-off__fx-r1, .la-cannabis-off .la-cannabis-off__fx-r2, .la-cannabis-off .la-cannabis-off__fx-r3, .la-cannabis-off .la-cannabis-off__fx-l1, .la-cannabis-off .la-cannabis-off__fx-l2, .la-cannabis-off .la-cannabis-off__fx-l3, .la-cannabis-off .la-cannabis-off__fx-stem, .la-cannabis-off .la-cannabis-off__fx-full, .la-cannabis-off .la-cannabis-off__slash { animation: none !important; } }
`

export function CannabisOffIcon({ size = 24, animate, className, ...props }: CannabisOffIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')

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
      className={`la-cannabis-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-cannabis-off-cut-${uid}`} maskUnits="userSpaceOnUse" x="-10" y="-14" width="44" height="50">
          <rect x="-10" y="-14" width="44" height="50" fill="#fff" stroke="none" />
          <path stroke="#000" strokeWidth={5.4} d="m2 2 20 20" />
        </mask>
      </defs>
      <g className="la-cannabis-off__jolt">
        <g className="la-cannabis-off__leaf">
          <path d="M12 22v-4c1.5 1.5 3.5 3 6 3 0-1.5-.5-3.5-2-5" />
          <path d="M13.988 8.327C13.902 6.054 13.365 3.82 12 2a9.3 9.3 0 0 0-1.445 2.9" />
          <path d="M17.375 11.725C18.882 10.53 21 7.841 21 6c-2.324 0-5.08 1.296-6.662 2.684" />
          <path d="M21.024 15.378A15 15 0 0 0 22 15c-.426-1.279-2.67-2.557-4.25-2.907" />
          <path d="M6.995 6.992C5.714 6.4 4.29 6 3 6c0 2 2.5 5 4 6-1.5 0-4.5 1.5-5 3 3.5 1.5 6 1 6 1-1.5 1.5-2 3.5-2 5 2.5 0 4.5-1.5 6-3" />
        </g>
        <path className="la-cannabis-off__fx-stem" d="M12 22v-4" />
        <path className="la-cannabis-off__fx-top" fill="currentColor" d="M12 16 10 9c0-2.5.5-5 2-7 1.5 2 2 4.5 2 7z" />
        <path className="la-cannabis-off__fx-r1" fill="currentColor" d="M12 16l2-7c1.5-1.5 4.5-3 7-3 0 2-2.5 5-4 6z" />
        <path className="la-cannabis-off__fx-r2" fill="currentColor" d="M12 16l5-4c1.5 0 4.5 1.5 5 3-3.5 1.5-6 1-6 1z" />
        <path className="la-cannabis-off__fx-r3" fill="currentColor" d="M12 16h4c1.5 1.5 2 3.5 2 5-2.5 0-4.5-1.5-6-3z" />
        <path className="la-cannabis-off__fx-l1" fill="currentColor" d="M12 16l-2-7C8.5 7.5 5.5 6 3 6c0 2 2.5 5 4 6z" />
        <path className="la-cannabis-off__fx-l2" fill="currentColor" d="M12 16l-5-4c-1.5 0-4.5 1.5-5 3 3.5 1.5 6 1 6 1z" />
        <path className="la-cannabis-off__fx-l3" fill="currentColor" d="M12 16H8c-1.5 1.5-2 3.5-2 5 2.5 0 4.5-1.5 6-3z" />
        <g mask={`url(#la-cannabis-off-cut-${uid})`}>
          <path className="la-cannabis-off__fx-full" fill="currentColor" d="M7 12c-1.5 0-4.5 1.5-5 3 3.5 1.5 6 1 6 1-1.5 1.5-2 3.5-2 5 2.5 0 4.5-1.5 6-3 1.5 1.5 3.5 3 6 3 0-1.5-.5-3.5-2-5 0 0 2.5.5 6-1-.5-1.5-3.5-3-5-3 1.5-1 4-4 4-6-2.5 0-5.5 1.5-7 3 0-2.5-.5-5-2-7-1.5 2-2 4.5-2 7-1.5-1.5-4.5-3-7-3 0 2 2.5 5 4 6z" />
        </g>
        <path className="la-cannabis-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default CannabisOffIcon
