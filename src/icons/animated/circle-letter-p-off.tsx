import { useId, type SVGProps } from 'react'

export interface CircleLetterPOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tapped, but off: the slash pulls back up into its top corner and the ring and the P heal whole; the P is tapped
// like circle-letter-p and the button inverts and floods with ink, but as the ink reaches the rim the slash strikes
// back down through it, cutting the P, and the moment it lands the button lets go: the P turns back and the ink
// drains out into the rim.
// The slash retracts and redraws linearly from its top end, so each ring patch is switched with steps() at the moment
// the slash's end passes its cut (the top-left one only once the slash has gone, so its last stub is never left
// floating outside a closed ring). The P stays whole, white, while the slash crosses the ink, and is cut again only
// when the button lets go, so a cut P is never shown in reverse. The ink disc is masked by the P and by a band round the slash, and the P by the
// disc, as in circle-letter-p. The band runs from 1.5u above the slash to the line 4u below it, where the ring
// and the P are cut, so the ink's cut ends line up with the ring's.
const css = `
.la-circle-letter-p-off .la-circle-letter-p-off__press { transform-box: fill-box; transform-origin: center; }
.la-circle-letter-p-off .la-circle-letter-p-off__fx-flood, .la-circle-letter-p-off .la-circle-letter-p-off__flood, .la-circle-letter-p-off .la-circle-letter-p-off__hole { transform-box: view-box; transform-origin: 12px 12px; transform: scale(0); }
.la-circle-letter-p-off .la-circle-letter-p-off__fx-flood, .la-circle-letter-p-off .la-circle-letter-p-off__fx-heal-tl, .la-circle-letter-p-off .la-circle-letter-p-off__fx-heal-p, .la-circle-letter-p-off .la-circle-letter-p-off__fx-heal-br { opacity: 0; }
.la-circle-letter-p-off:hover .la-circle-letter-p-off__slash, .la-circle-letter-p-off.la-on .la-circle-letter-p-off__slash { animation: la-circle-letter-p-off-slash .82s linear both; }
.la-circle-letter-p-off:hover .la-circle-letter-p-off__fx-heal-tl, .la-circle-letter-p-off.la-on .la-circle-letter-p-off__fx-heal-tl { animation: la-circle-letter-p-off-heal-tl .82s steps(1, end) both; }
.la-circle-letter-p-off:hover .la-circle-letter-p-off__fx-heal-p, .la-circle-letter-p-off.la-on .la-circle-letter-p-off__fx-heal-p { animation: la-circle-letter-p-off-heal-p .82s steps(1, end) both; }
.la-circle-letter-p-off:hover .la-circle-letter-p-off__fx-heal-br, .la-circle-letter-p-off.la-on .la-circle-letter-p-off__fx-heal-br { animation: la-circle-letter-p-off-heal-br .82s steps(1, end) both; }
.la-circle-letter-p-off:hover .la-circle-letter-p-off__press, .la-circle-letter-p-off.la-on .la-circle-letter-p-off__press { animation: la-circle-letter-p-off-press .82s both; }
.la-circle-letter-p-off:hover .la-circle-letter-p-off__fx-flood, .la-circle-letter-p-off.la-on .la-circle-letter-p-off__fx-flood { animation: la-circle-letter-p-off-ink .82s both; }
.la-circle-letter-p-off:hover .la-circle-letter-p-off__flood, .la-circle-letter-p-off.la-on .la-circle-letter-p-off__flood { animation: la-circle-letter-p-off-flood .82s both; }
.la-circle-letter-p-off:hover .la-circle-letter-p-off__hole, .la-circle-letter-p-off.la-on .la-circle-letter-p-off__hole { animation: la-circle-letter-p-off-hole .82s both; }
@keyframes la-circle-letter-p-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  18.29%, 48.78% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; }
  63.41%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-circle-letter-p-off-heal-br {
  0% { opacity: 0; }
  3.66% { opacity: 1; }
  61.76%, 100% { opacity: 0; }
}
@keyframes la-circle-letter-p-off-heal-p {
  0% { opacity: 0; }
  12.07% { opacity: 1; }
  63.41%, 100% { opacity: 0; }
}
@keyframes la-circle-letter-p-off-heal-tl {
  0% { opacity: 0; }
  18.3% { opacity: 1; }
  52.44%, 100% { opacity: 0; }
}
@keyframes la-circle-letter-p-off-press {
  0%, 21.95% { transform: none; animation-timing-function: ease-in; }
  32.93% { transform: translateY(.6px) scale(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.4%, 100% { transform: none; }
}
@keyframes la-circle-letter-p-off-flood {
  0%, 32.9% { transform: scale(0); animation-timing-function: linear; }
  33% { transform: scale(.66); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  51.2%, 79.3% { transform: none; }
  79.4%, 100% { transform: scale(0); }
}
@keyframes la-circle-letter-p-off-ink {
  0%, 32.9% { transform: scale(0); opacity: 1; animation-timing-function: linear; }
  33% { transform: scale(.66); opacity: 1; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  51.2%, 79.3% { transform: none; opacity: 1; }
  79.4%, 100% { transform: scale(0); opacity: 0; }
}
@keyframes la-circle-letter-p-off-hole {
  0%, 63.41% { transform: scale(0); animation-timing-function: linear; }
  63.5% { transform: scale(.78); animation-timing-function: cubic-bezier(.35, 0, .3, 1); }
  79.3% { transform: none; }
  79.4%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-circle-letter-p-off .la-circle-letter-p-off__slash, .la-circle-letter-p-off .la-circle-letter-p-off__fx-heal-tl, .la-circle-letter-p-off .la-circle-letter-p-off__fx-heal-p, .la-circle-letter-p-off .la-circle-letter-p-off__fx-heal-br, .la-circle-letter-p-off .la-circle-letter-p-off__press, .la-circle-letter-p-off .la-circle-letter-p-off__fx-flood, .la-circle-letter-p-off .la-circle-letter-p-off__flood, .la-circle-letter-p-off .la-circle-letter-p-off__hole { animation: none !important; } }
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
        {/* the ink: everywhere but the P, a band round the slash and the hole */}
        <mask id={inkId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g className="la-circle-letter-p-off__press" stroke="black">
            <path d="M12 12h1a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V9" />
            <path d="M9 14.657V16" />
            <path className="la-circle-letter-p-off__fx-heal-p" d="M9 12h3M9 9v5.657" />
          </g>
          <g transform="translate(-.53 .53)">
            <path className="la-circle-letter-p-off__slash" pathLength={1} stroke="black" strokeWidth={6.5} d="M22 22 2 2" />
          </g>
          <circle className="la-circle-letter-p-off__hole" cx="12" cy="12" r="10.5" fill="black" stroke="none" />
        </mask>
        {/* the P: everywhere but the ink, unless the hole has opened there */}
        <mask id={letterId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <circle className="la-circle-letter-p-off__flood" cx="12" cy="12" r="10.5" fill="black" stroke="none" />
          <circle className="la-circle-letter-p-off__hole" cx="12" cy="12" r="10.5" fill="white" stroke="none" />
        </mask>
      </defs>
      <circle className="la-circle-letter-p-off__fx-flood" cx="12" cy="12" r="10.5" fill="currentColor" stroke="none" mask={`url(#${inkId})`} />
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
