import { useId, type SVGProps } from 'react'

export interface CandyOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No sweets: the slash pulls back and the candy is whole, its wrapper ends untwist and the bare sweet starts to
// roll out, but the slash strikes across it and the wrapper is shut again on the spot.
const css = `
.la-candy-off .la-candy-off__end-1 { transform-box: view-box; transform-origin: 16.5px 7.5px; }
.la-candy-off .la-candy-off__end-2 { transform-box: view-box; transform-origin: 7.5px 16.5px; }
.la-candy-off .la-candy-off__fx-sweet { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-candy-off .la-candy-off__fx-whole { opacity: 0; }
.la-candy-off .la-candy-off__fx-stripes { opacity: 0; }
.la-candy-off .la-candy-off__fx-ink { opacity: 0; }
.la-candy-off:hover :is(.la-candy-off__end-1, .la-candy-off__end-2), .la-candy-off.la-on :is(.la-candy-off__end-1, .la-candy-off__end-2) { animation: la-candy-off-untwist 1.1s both; }
.la-candy-off:hover .la-candy-off__cut, .la-candy-off.la-on .la-candy-off__cut { animation: la-candy-off-cut 1.1s both; }
.la-candy-off:hover .la-candy-off__fx-whole, .la-candy-off.la-on .la-candy-off__fx-whole { animation: la-candy-off-whole 1.1s both; }
.la-candy-off:hover .la-candy-off__fx-stripes, .la-candy-off.la-on .la-candy-off__fx-stripes { animation: la-candy-off-fx-stripes 1.1s both; }
.la-candy-off:hover .la-candy-off__fx-sweet, .la-candy-off.la-on .la-candy-off__fx-sweet { animation: la-candy-off-roll 1.1s both; }
.la-candy-off:hover .la-candy-off__slash, .la-candy-off.la-on .la-candy-off__slash { animation: la-candy-off-slash 1.1s both; }
.la-candy-off:hover .la-candy-off__sign, .la-candy-off.la-on .la-candy-off__sign { animation: la-candy-off-jolt 1.1s both; }
.la-candy-off:hover .la-candy-off__fx-ink, .la-candy-off.la-on .la-candy-off__fx-ink { animation: la-candy-off-ink 1.1s both; }
@keyframes la-candy-off-untwist {
  0%, 18% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33% { opacity: 1; transform: rotate(-70deg) scale(.4); animation-timing-function: steps(1, end); }
  33.1% { opacity: 0; transform: rotate(-70deg) scale(.4); animation-timing-function: steps(1, end); }
  67% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-candy-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  9% { opacity: 0; animation-timing-function: steps(1, end); }
  67% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-candy-off-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9% { opacity: 1; animation-timing-function: steps(1, end); }
  67% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-candy-off-fx-stripes {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  31% { opacity: 0; animation-timing-function: steps(1, end); }
  67% { opacity: 1; animation-timing-function: steps(1, end); }
  99.9% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-candy-off-roll {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  31% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  63% { opacity: 1; transform: rotate(150deg); animation-timing-function: steps(1, end); }
  67% { opacity: 0; transform: rotate(150deg); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-candy-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  16% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: .99; animation-timing-function: steps(1, end); }
  16.1% { opacity: 0; stroke-dasharray: 1.05 1.2; stroke-dashoffset: .99; animation-timing-function: steps(1, end); }
  60% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: .99; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; }
  100% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; }
}
@keyframes la-candy-off-jolt {
  0%, 66% { transform: none; animation-timing-function: steps(1, end); }
  67% { transform: translate(.9px, .9px); animation-timing-function: linear; }
  76% { transform: translate(.9px, .9px); animation-timing-function: ease-out; }
  90% { transform: none; }
  100% { transform: none; }
}
@keyframes la-candy-off-ink {
  0%, 99.9% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-candy-off .la-candy-off__end-1, .la-candy-off .la-candy-off__end-2, .la-candy-off .la-candy-off__cut, .la-candy-off .la-candy-off__fx-whole, .la-candy-off .la-candy-off__fx-stripes, .la-candy-off .la-candy-off__fx-sweet, .la-candy-off .la-candy-off__slash, .la-candy-off .la-candy-off__sign, .la-candy-off .la-candy-off__fx-ink { animation: none !important; } }
`

export function CandyOffIcon({ size = 24, animate, className, ...props }: CandyOffIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const maskId = `la-candy-off-mask-${uid}`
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
      className={`la-candy-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path d="M10 8.6v7.7M14 7.7v7.7" stroke="#000" />
        </mask>
      </defs>
      <g className="la-candy-off__sign">
        <g className="la-candy-off__cut">
          <path d="M10 10v7.9" />
          <path d="M11.802 6.145a5 5 0 0 1 6.053 6.053" />
          <path d="M14 6.1v2.243" />
          <path d="m15.5 15.571-.964.964a5 5 0 0 1-7.071 0 5 5 0 0 1 0-7.07l.964-.965" />
        </g>
        <path className="la-candy-off__end-1" d="M16 7V3a1 1 0 0 1 1.707-.707 2.5 2.5 0 0 0 2.152.717 1 1 0 0 1 1.131 1.131 2.5 2.5 0 0 0 .717 2.152A1 1 0 0 1 21 8h-4" />
        <path className="la-candy-off__end-2" d="M8 17v4a1 1 0 0 1-1.707.707 2.5 2.5 0 0 0-2.152-.717 1 1 0 0 1-1.131-1.131 2.5 2.5 0 0 0-.717-2.152A1 1 0 0 1 3 16h4" />
        {/* the uncut candy, and the bare sweet with the stripes cut out of it */}
        <g className="la-candy-off__fx-whole">
          <path className="la-candy-off__fx-ink" d="M16.536 7.465a5 5 0 0 0-7.072 0l-2 2a5 5 0 0 0 0 7.07 5 5 0 0 0 7.072 0l2-2a5 5 0 0 0 0-7.07" />
          <path className="la-candy-off__fx-stripes" d="M10 7v10.9M14 6.1V17" />
          <g className="la-candy-off__fx-sweet">
            <path className="la-candy-off__fx-ink" d="M16.536 7.465a5 5 0 0 0-7.072 0l-2 2a5 5 0 0 0 0 7.07 5 5 0 0 0 7.072 0l2-2a5 5 0 0 0 0-7.07" fill="currentColor" mask={`url(#${maskId})`} />
          </g>
        </g>
        <path className="la-candy-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default CandyOffIcon
