import { useId, type SVGProps } from 'react'

export interface BaggageClaimPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// At the carousel: the suitcase is whisked off the trolley and the wrong things are dumped on it, first somebody's present,
// then somebody's cat, each one weighing the trolley down, until at last the right suitcase lands: that's mine!
// Each load comes down over the one before it: three black and white sheets slide down in the masks, one per change.
const css = `
.la-baggage-claim-playful .la-baggage-claim-playful__fx-sheet-1, .la-baggage-claim-playful .la-baggage-claim-playful__fx-sheet-2, .la-baggage-claim-playful .la-baggage-claim-playful__fx-sheet-3 { opacity: 0; }
.la-baggage-claim-playful .la-baggage-claim-playful__fx-gift, .la-baggage-claim-playful .la-baggage-claim-playful__fx-cat, .la-baggage-claim-playful .la-baggage-claim-playful__fx-hooray { opacity: 0; }
.la-baggage-claim-playful:hover .la-baggage-claim-playful__frame, .la-baggage-claim-playful.la-on .la-baggage-claim-playful__frame { animation: la-baggage-claim-playful-frame 1.3s both; }
.la-baggage-claim-playful:hover .la-baggage-claim-playful__case, .la-baggage-claim-playful.la-on .la-baggage-claim-playful__case { animation: la-baggage-claim-playful-case 1.3s both; }
.la-baggage-claim-playful:hover .la-baggage-claim-playful__fx-gift, .la-baggage-claim-playful.la-on .la-baggage-claim-playful__fx-gift { animation: la-baggage-claim-playful-gift 1.3s both; }
.la-baggage-claim-playful:hover .la-baggage-claim-playful__fx-cat, .la-baggage-claim-playful.la-on .la-baggage-claim-playful__fx-cat { animation: la-baggage-claim-playful-cat 1.3s both; }
.la-baggage-claim-playful:hover .la-baggage-claim-playful__fx-hooray, .la-baggage-claim-playful.la-on .la-baggage-claim-playful__fx-hooray { animation: la-baggage-claim-playful-hooray 1.3s both; }
.la-baggage-claim-playful:hover .la-baggage-claim-playful__fx-sheet-1, .la-baggage-claim-playful.la-on .la-baggage-claim-playful__fx-sheet-1 { animation: la-baggage-claim-playful-sheet-1 1.3s both; }
.la-baggage-claim-playful:hover .la-baggage-claim-playful__fx-sheet-2, .la-baggage-claim-playful.la-on .la-baggage-claim-playful__fx-sheet-2 { animation: la-baggage-claim-playful-sheet-2 1.3s both; }
.la-baggage-claim-playful:hover .la-baggage-claim-playful__fx-sheet-3, .la-baggage-claim-playful.la-on .la-baggage-claim-playful__fx-sheet-3 { animation: la-baggage-claim-playful-sheet-3 1.3s both; }
@keyframes la-baggage-claim-playful-frame {
  0% { transform: none; animation-timing-function: linear; }
  16.15% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.92% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.31% { transform: none; animation-timing-function: linear; }
  46.15% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.92% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.31% { transform: none; animation-timing-function: linear; }
  75.77% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.54% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.46%, 100% { transform: none; }
}
@keyframes la-baggage-claim-playful-case {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  6.92% { transform: translateY(-.9px); animation-timing-function: steps(1, end); }
  66.15% { transform: translateY(-1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.77% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.54% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.46%, 100% { transform: none; }
}
@keyframes la-baggage-claim-playful-gift {
  0% { opacity: 0; transform: translateY(-1.2px); animation-timing-function: steps(1, end); }
  6.92% { opacity: 1; transform: translateY(-1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.15% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.92% { opacity: 1; transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.31% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  47.31%, 100% { opacity: 0; transform: none; }
}
@keyframes la-baggage-claim-playful-cat {
  0% { opacity: 0; transform: translateY(-1.2px); animation-timing-function: steps(1, end); }
  36.92% { opacity: 1; transform: translateY(-1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.15% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.92% { opacity: 1; transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.31% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  76.92%, 100% { opacity: 0; transform: none; }
}
@keyframes la-baggage-claim-playful-hooray {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  76.92% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: cubic-bezier(.25, .5, .3, 1); }
  83.85% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  86.92% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  97.69% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.95; animation-timing-function: steps(1, end); }
  97.77%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.95; }
}
@keyframes la-baggage-claim-playful-sheet-1 {
  0%, 6.92% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.31%, 100% { opacity: 1; transform: translateY(17px); }
}
@keyframes la-baggage-claim-playful-sheet-2 {
  0%, 36.92% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.31%, 100% { opacity: 1; transform: translateY(17px); }
}
@keyframes la-baggage-claim-playful-sheet-3 {
  0%, 66.15% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.92%, 100% { opacity: 1; transform: translateY(17px); }
}
@media (prefers-reduced-motion: reduce) { .la-baggage-claim-playful .la-baggage-claim-playful__fx-sheet-3, .la-baggage-claim-playful .la-baggage-claim-playful__fx-sheet-2, .la-baggage-claim-playful .la-baggage-claim-playful__fx-sheet-1, .la-baggage-claim-playful .la-baggage-claim-playful__frame, .la-baggage-claim-playful .la-baggage-claim-playful__case, .la-baggage-claim-playful .la-baggage-claim-playful__fx-gift, .la-baggage-claim-playful .la-baggage-claim-playful__fx-cat, .la-baggage-claim-playful .la-baggage-claim-playful__fx-hooray { animation: none !important; } }
`

export function BaggageClaimPlayfulIcon({ size = 24, animate, className, ...props }: BaggageClaimPlayfulIconProps) {
  const id = `la-baggage-claim-playful-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-baggage-claim-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-on-case`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-baggage-claim-playful__fx-sheet-1" fill="#000" stroke="none" d="M0-20h24v20H0z" />
          <path className="la-baggage-claim-playful__fx-sheet-3" fill="#fff" stroke="none" d="M0-20h24v20H0z" />
        </mask>
        <mask id={`${id}-on-gift`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#000" stroke="none" />
          <path className="la-baggage-claim-playful__fx-sheet-1" fill="#fff" stroke="none" d="M0-20h24v20H0z" />
          <path className="la-baggage-claim-playful__fx-sheet-2" fill="#000" stroke="none" d="M0-20h24v20H0z" />
        </mask>
        <mask id={`${id}-on-cat`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#000" stroke="none" />
          <path className="la-baggage-claim-playful__fx-sheet-2" fill="#fff" stroke="none" d="M0-20h24v20H0z" />
          <path className="la-baggage-claim-playful__fx-sheet-3" fill="#000" stroke="none" d="M0-20h24v20H0z" />
        </mask>
        <mask id={`${id}-gift`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path stroke="#000" strokeWidth={1.6} strokeLinecap="butt" d="M14.5 6.6v9M8 10.2h13" />
        </mask>
        <mask id={`${id}-cat`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path stroke="#000" strokeWidth={1.5} d="M12.6 6.9v.5M15.4 6.9v.5" />
        </mask>
      </defs>
      <g className="la-baggage-claim-playful__frame">
        <path d="M22 18H6a2 2 0 0 1-2-2V7a2 2 0 0 0-2-2" />
      </g>
      <g mask={`url(#${id}-on-case)`}><g className="la-baggage-claim-playful__case">
        <path d="M17 14V4a2 2 0 0 0-2-2h-1a2 2 0 0 0-2 2v10" />
        <rect width="13" height="8" x="8" y="6" rx="1" />
      </g></g>
      {/* the wrong luggage: a present with a bow, and a cat */}
      <g mask={`url(#${id}-on-gift)`}><g className="la-baggage-claim-playful__fx-gift">
        <path className="la-baggage-claim-playful__fx-gift-bow" strokeWidth={1.7} d="M14.5 6c-.6-3-4.2-3.9-4.2-1.9C10.3 5.6 12.5 6 14.5 6s4.2-.4 4.2-1.900c0-2-3.6-1.1-4.2 1.9" />
        <g mask={`url(#${id}-gift)`}>
          <path className="la-baggage-claim-playful__fx-gift-box" fill="currentColor" strokeWidth={1.5} d="M9 6.900h11v7.500H9z" />
        </g>
      </g></g>
      <g mask={`url(#${id}-on-cat)`}><g className="la-baggage-claim-playful__fx-cat" mask={`url(#${id}-cat)`}>
        <path className="la-baggage-claim-playful__fx-cat-body" fill="currentColor" strokeWidth={1.2} d="M10.6 3v4.600c0 1 .5 1.7 1.1 2.1-1 1-1.5 2.6-1.5 5h7.600c0-2.4-.5-4-1.5-5 .6-.4 1.1-1.1 1.1-2.100V3l-1.9 1.600h-3z" />
        <path className="la-baggage-claim-playful__fx-cat-tail" d="M17.8 14.300c3 .2 3.8-1.4 3.2-3.1-.4-1.2-.2-2 .6-2.5" />
      </g></g>
      <circle cx="18" cy="20" r="2" />
      <circle cx="9" cy="20" r="2" />
      <path className="la-baggage-claim-playful__fx-hooray" pathLength={1} d="M9.5 3 8.3 1.5" />
      <path className="la-baggage-claim-playful__fx-hooray" pathLength={1} d="M19.5 3l1.2-1.5" />
    </svg>
  )
}

export default BaggageClaimPlayfulIcon
