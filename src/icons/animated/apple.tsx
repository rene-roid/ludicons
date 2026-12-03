import { useId, type SVGProps } from 'react'

export interface AppleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Two bites are taken out of the right side (chomp, chomp). Each bite is a circle in a mask that cuts
// the outline, plus a "__fx" edge circle clipped to the inside of the apple that draws the concave
// bitten edge. Both snap open together, the apple recoils and the stem shivers. After a short beat the
// apple heals: both bites slide back out of the edge together, refilling it, and it ends on the untouched Lucide apple (every bite
// circle is scale(0) at rest).
const css = `
.la-apple .la-apple__bite-1, .la-apple .la-apple__bite-2, .la-apple .la-apple__fx-edge-1, .la-apple .la-apple__fx-edge-2 { transform-box: fill-box; transform-origin: center; transform: scale(0); }
.la-apple .la-apple__stem { transform-box: view-box; transform-origin: 12px 6.5px; }
.la-apple:hover :is(.la-apple__bite-1, .la-apple__fx-edge-1), .la-apple.la-on :is(.la-apple__bite-1, .la-apple__fx-edge-1) { animation: la-apple-chomp-1 1.2s .12s both; }
.la-apple:hover :is(.la-apple__bite-2, .la-apple__fx-edge-2), .la-apple.la-on :is(.la-apple__bite-2, .la-apple__fx-edge-2) { animation: la-apple-chomp-2 .9s .42s both; }
.la-apple:hover .la-apple__body, .la-apple.la-on .la-apple__body { animation: la-apple-recoil .7s ease-out both; }
.la-apple:hover .la-apple__stem, .la-apple.la-on .la-apple__stem { animation: la-apple-shiver .7s ease-in-out both; }
@keyframes la-apple-chomp-1 {
  0%   { transform: scale(0); animation-timing-function: cubic-bezier(.2, 1.4, .5, 1); }
  18%  { transform: scale(1); }
  65%  { transform: scale(1); animation-timing-function: cubic-bezier(.55, 0, .25, 1); }
  98%  { transform: translateX(5px) scale(1); }
  100% { transform: translateX(5px) scale(0); }
}
@keyframes la-apple-chomp-2 {
  0%   { transform: scale(0); animation-timing-function: cubic-bezier(.2, 1.4, .5, 1); }
  24%  { transform: scale(1); }
  53%  { transform: scale(1); animation-timing-function: cubic-bezier(.55, 0, .25, 1); }
  98%  { transform: translateX(5px) scale(1); }
  100% { transform: translateX(5px) scale(0); }
}
@keyframes la-apple-recoil {
  0%, 12%, 42%, 100% { transform: none; }
  22%, 52% { transform: translateX(-.8px) rotate(-3deg); }
  32%, 62% { transform: translateX(.3px) rotate(1deg); }
}
@keyframes la-apple-shiver {
  0%, 100% { transform: none; }
  25% { transform: rotate(-14deg); }
  50% { transform: rotate(10deg); }
  75% { transform: rotate(-5deg); }
}
@media (prefers-reduced-motion: reduce) { .la-apple .la-apple__bite-1, .la-apple .la-apple__bite-2, .la-apple .la-apple__fx-edge-1, .la-apple .la-apple__fx-edge-2, .la-apple .la-apple__body, .la-apple .la-apple__stem { animation: none !important; } }
`

export function AppleIcon({ size = 24, animate, className, ...props }: AppleIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const maskId = `la-apple-bite-${uid}`
  const clipId = `la-apple-inside-${uid}`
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
      className={`la-apple${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-apple__bite-1" cx="22.6" cy="9" r="2.8" fill="#000" stroke="none" />
          <circle className="la-apple__bite-2" cx="22" cy="13.2" r="2.5" fill="#000" stroke="none" />
        </mask>
        <clipPath id={clipId}>
          <path d="M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472A6 6 0 0 0 2 11a15.1 15.1 0 0 0 3.763 10 3 3 0 0 0 3.648.648 5.5 5.5 0 0 1 5.178 0A3 3 0 0 0 18.237 21" />
        </clipPath>
      </defs>
      <path className="la-apple__stem" d="M12 6.528V3a1 1 0 0 1 1-1" />
      <g className="la-apple__body" style={{ transformBox: 'view-box', transformOrigin: '12px 14px' }}>
        <g mask={`url(#${maskId})`}>
          <path d="M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472A6 6 0 0 0 2 11a15.1 15.1 0 0 0 3.763 10 3 3 0 0 0 3.648.648 5.5 5.5 0 0 1 5.178 0A3 3 0 0 0 18.237 21" />
          {/* bitten edges: only visible inside the apple, and only while a bite is open */}
          <g clipPath={`url(#${clipId})`}>
            <circle className="la-apple__fx-edge-1" cx="22.6" cy="9" r="3.8" />
            <circle className="la-apple__fx-edge-2" cx="22" cy="13.2" r="3.5" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default AppleIcon
