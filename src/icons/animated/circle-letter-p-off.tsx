import { useId, type SVGProps } from 'react'

export interface CircleLetterPOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tapped, but off: the slash pulls back up into its top corner and the ring and the P heal whole; the P is tapped
// like circle-letter-p and the ink starts to flood out from it, but the slash strikes back down through it while it
// spreads and the flood stops dead, cut by the slash; it hangs a beat, then drains back into the middle and is gone.
// The slash retracts and redraws linearly from its top end, so each __fx patch is switched with steps() at the moment
// the slash's end passes its cut. The ink disc is masked by the P and by a band round the slash, and the P by the
// disc, as in circle-letter-p.
const css = `
.la-circle-letter-p-off .la-circle-letter-p-off__press { transform-box: fill-box; transform-origin: center; }
.la-circle-letter-p-off .la-circle-letter-p-off__fx-flood, .la-circle-letter-p-off .la-circle-letter-p-off__flood { transform-box: view-box; transform-origin: 12px 12px; transform: scale(0); }
.la-circle-letter-p-off .la-circle-letter-p-off__fx-flood, .la-circle-letter-p-off .la-circle-letter-p-off__fx-heal-tl, .la-circle-letter-p-off .la-circle-letter-p-off__fx-heal-p, .la-circle-letter-p-off .la-circle-letter-p-off__fx-heal-br { opacity: 0; }
.la-circle-letter-p-off:hover .la-circle-letter-p-off__slash, .la-circle-letter-p-off.la-on .la-circle-letter-p-off__slash { animation: la-circle-letter-p-off-slash 1.1s linear both; }
.la-circle-letter-p-off:hover .la-circle-letter-p-off__fx-heal-tl, .la-circle-letter-p-off.la-on .la-circle-letter-p-off__fx-heal-tl { animation: la-circle-letter-p-off-heal-tl 1.1s steps(1, end) both; }
.la-circle-letter-p-off:hover .la-circle-letter-p-off__fx-heal-p, .la-circle-letter-p-off.la-on .la-circle-letter-p-off__fx-heal-p { animation: la-circle-letter-p-off-heal-p 1.1s steps(1, end) both; }
.la-circle-letter-p-off:hover .la-circle-letter-p-off__fx-heal-br, .la-circle-letter-p-off.la-on .la-circle-letter-p-off__fx-heal-br { animation: la-circle-letter-p-off-heal-br 1.1s steps(1, end) both; }
.la-circle-letter-p-off:hover .la-circle-letter-p-off__press, .la-circle-letter-p-off.la-on .la-circle-letter-p-off__press { animation: la-circle-letter-p-off-press 1.1s both; }
.la-circle-letter-p-off:hover .la-circle-letter-p-off__fx-flood, .la-circle-letter-p-off.la-on .la-circle-letter-p-off__fx-flood { animation: la-circle-letter-p-off-ink 1.1s both; }
.la-circle-letter-p-off:hover .la-circle-letter-p-off__flood, .la-circle-letter-p-off.la-on .la-circle-letter-p-off__flood { animation: la-circle-letter-p-off-flood 1.1s both; }
@keyframes la-circle-letter-p-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  15%, 36% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; }
  42%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-circle-letter-p-off-heal-br {
  0% { opacity: 0; }
  3% { opacity: 1; }
  41.32%, 100% { opacity: 0; }
}
@keyframes la-circle-letter-p-off-heal-p {
  0% { opacity: 0; }
  9.9% { opacity: 1; }
  39.27%, 100% { opacity: 0; }
}
@keyframes la-circle-letter-p-off-heal-tl {
  0% { opacity: 0; }
  12.7% { opacity: 1; }
  37.5%, 100% { opacity: 0; }
}
@keyframes la-circle-letter-p-off-press {
  0%, 17% { transform: none; animation-timing-function: ease-in; }
  25% { transform: translateY(.5px) scale(.86); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45%, 100% { transform: none; }
}
@keyframes la-circle-letter-p-off-flood {
  0%, 24% { transform: scale(0); animation-timing-function: cubic-bezier(.15, .7, .6, .8); }
  42%, 56% { transform: scale(.82); animation-timing-function: cubic-bezier(.55, 0, .8, .45); }
  72%, 100% { transform: scale(0); }
}
@keyframes la-circle-letter-p-off-ink {
  0%, 24% { transform: scale(0); opacity: 1; animation-timing-function: cubic-bezier(.15, .7, .6, .8); }
  42%, 56% { transform: scale(.82); opacity: 1; animation-timing-function: cubic-bezier(.55, 0, .8, .45); }
  72% { transform: scale(0); opacity: 1; }
  72.1%, 100% { transform: scale(0); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-letter-p-off .la-circle-letter-p-off__slash, .la-circle-letter-p-off .la-circle-letter-p-off__fx-heal-tl, .la-circle-letter-p-off .la-circle-letter-p-off__fx-heal-p, .la-circle-letter-p-off .la-circle-letter-p-off__fx-heal-br, .la-circle-letter-p-off .la-circle-letter-p-off__press, .la-circle-letter-p-off .la-circle-letter-p-off__fx-flood, .la-circle-letter-p-off .la-circle-letter-p-off__flood { animation: none !important; } }
`

export function CircleLetterPOffIcon({ size = 24, animate, className, ...props }: CircleLetterPOffIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const inkId = `la-circle-letter-p-off-ink-${id}`
  const letterId = `la-circle-letter-p-off-letter-${id}`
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
      className={`la-circle-letter-p-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the ink: everywhere but the P and a band round the slash */}
        <mask id={inkId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g className="la-circle-letter-p-off__press" stroke="black">
            <path d="M12 12h1a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V9" />
            <path d="M9 14.657V16" />
            <path className="la-circle-letter-p-off__fx-heal-p" d="M9 12h3M9 9v5.657" />
          </g>
          <path className="la-circle-letter-p-off__slash" pathLength={1} stroke="black" strokeWidth={4} d="M22 22 2 2" />
        </mask>
        {/* the P: everywhere but the ink */}
        <mask id={letterId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <circle className="la-circle-letter-p-off__flood" cx="12" cy="12" r="9.6" fill="black" stroke="none" />
        </mask>
      </defs>
      <circle className="la-circle-letter-p-off__fx-flood" cx="12" cy="12" r="9.6" fill="currentColor" stroke="none" mask={`url(#${inkId})`} />
      <g mask={`url(#${letterId})`}>
        <g className="la-circle-letter-p-off__press">
          <path d="M12 12h1a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V9" />
          <path d="M9 14.657V16" />
          {/* the P's cuts, healed while the slash is away */}
          <path className="la-circle-letter-p-off__fx-heal-p" d="M9 12h3M9 9v5.657" />
        </g>
      </g>
      <path d="M15.652 21.31A10 10 0 0 1 2.691 8.348" />
      <path d="M4.929 4.929a10 10 0 0 1 16.729 4.483 10 10 0 0 1-2.588 9.658" />
      {/* the ring's cuts, healed while the slash is away */}
      <path className="la-circle-letter-p-off__fx-heal-tl" d="M2.691 8.348A10 10 0 0 1 4.929 4.929" />
      <path className="la-circle-letter-p-off__fx-heal-br" d="M19.071 19.071A10 10 0 0 1 15.652 21.31" />
      <path className="la-circle-letter-p-off__slash" pathLength={1} d="M22 22 2 2" />
    </svg>
  )
}

export default CircleLetterPOffIcon
