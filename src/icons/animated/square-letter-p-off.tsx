import { type SVGProps, useId } from 'react'

export interface SquareLetterPOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched off: the slash pulls back into its corner, the sign heals, and light sweeps up it as on square-letter-p, a white P on solid;
// then the slash strikes back down across it and the light goes out the moment it lands.
// A whole sign stands in for the cut one while the slash is away; a band along the slash, on its own dash, opens and heals the cuts.
const css = `
.la-square-letter-p-off .la-square-letter-p-off__fx-whole, .la-square-letter-p-off .la-square-letter-p-off__fx-ink { opacity: 0; }
.la-square-letter-p-off:hover .la-square-letter-p-off__sign, .la-square-letter-p-off.la-on .la-square-letter-p-off__sign { animation: la-square-letter-p-off-sign 1s both; }
.la-square-letter-p-off:hover .la-square-letter-p-off__cut, .la-square-letter-p-off.la-on .la-square-letter-p-off__cut { animation: la-square-letter-p-off-cut 1s both; }
.la-square-letter-p-off:hover .la-square-letter-p-off__fx-whole, .la-square-letter-p-off.la-on .la-square-letter-p-off__fx-whole { animation: la-square-letter-p-off-whole 1s both; }
.la-square-letter-p-off:hover .la-square-letter-p-off__fx-ink, .la-square-letter-p-off.la-on .la-square-letter-p-off__fx-ink { animation: la-square-letter-p-off-ink 1s both; }
.la-square-letter-p-off:hover .la-square-letter-p-off__slash, .la-square-letter-p-off.la-on .la-square-letter-p-off__slash { animation: la-square-letter-p-off-slash 1s both; }
@keyframes la-square-letter-p-off-sign {
  0%, 79.9% { transform: none; animation-timing-function: steps(1, end); }
  80% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-square-letter-p-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.1% { opacity: 0; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 1; }
}
@keyframes la-square-letter-p-off-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 0; }
}
@keyframes la-square-letter-p-off-ink {
  0%, 14% { opacity: 1; transform: translateY(18px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 0; transform: none; }
}
@keyframes la-square-letter-p-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.96; animation-timing-function: steps(1, end); }
  16.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.96; animation-timing-function: steps(1, end); }
  70% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.96; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-letter-p-off .la-square-letter-p-off__sign, .la-square-letter-p-off .la-square-letter-p-off__cut, .la-square-letter-p-off .la-square-letter-p-off__fx-whole, .la-square-letter-p-off .la-square-letter-p-off__fx-ink, .la-square-letter-p-off .la-square-letter-p-off__slash { animation: none !important; } }
`

export function SquareLetterPOffIcon({ size = 24, animate, className, ...props }: SquareLetterPOffIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const frameId = `la-square-letter-p-off-frame-${uid}`
  const bandId = `la-square-letter-p-off-band-${uid}`
  const cutId = `la-square-letter-p-off-cut-${uid}`
  const underId = `la-square-letter-p-off-under-${uid}`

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
      className={`la-square-letter-p-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={frameId}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
        </clipPath>
        <mask id={bandId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path className="la-square-letter-p-off__slash" pathLength={1} d="M20.94 23.06 .94 3.06" stroke="black" strokeWidth={3} strokeLinecap="butt" />
        </mask>
        <mask id={cutId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path d="M9 12h4a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V16" stroke="black" />
          <path className="la-square-letter-p-off__slash" pathLength={1} d="M22 22 2 2" stroke="black" strokeWidth={5.6} />
        </mask>
        <mask id={underId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <rect className="la-square-letter-p-off__fx-ink" x="3" y="3" width="18" height="18" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-square-letter-p-off__sign">
        <g mask={`url(#${underId})`}>
          <g className="la-square-letter-p-off__cut">
            <path d="M12 12h1a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V9" />
            <path d="M9 14.657V16" />
          </g>
          <g mask={`url(#${bandId})`}>
            <path className="la-square-letter-p-off__fx-whole" d="M9 12h4a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V16" />
          </g>
        </g>
        <g className="la-square-letter-p-off__cut">
          <path d="M15.343 21H5a2 2 0 0 1-2-2V8.657" />
          <path d="M3.586 3.586A2 2 0 0 1 5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-.586 1.414" />
        </g>
        <g mask={`url(#${bandId})`}>
          <rect className="la-square-letter-p-off__fx-whole" width="18" height="18" x="3" y="3" rx="2" />
        </g>
        <g clipPath={`url(#${frameId})`}>
          <g mask={`url(#${cutId})`}>
            <rect className="la-square-letter-p-off__fx-ink" x="3" y="3" width="18" height="18" fill="currentColor" stroke="none" />
          </g>
        </g>
        <path className="la-square-letter-p-off__slash" pathLength={1} d="M22 22 2 2" />
      </g>
    </svg>
  )
}

export default SquareLetterPOffIcon
