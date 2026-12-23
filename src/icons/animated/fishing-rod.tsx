import type { SVGProps } from 'react'

export interface FishingRodIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Got one: a fish swims up to the hook and bites, the rod bows under the pull, then the reel cranks and hauls the
// fish up out of the water, where it dangles and wriggles before it drops back in and the line runs down again.
const css = `
.la-fishing-rod { overflow: visible; }
.la-fishing-rod .la-fishing-rod__fx-gear, .la-fishing-rod .la-fishing-rod__fx-fish, .la-fishing-rod .la-fishing-rod__fx-crank { opacity: 0; }
.la-fishing-rod .la-fishing-rod__rod { transform-box: view-box; transform-origin: 20px 22px; }
.la-fishing-rod .la-fishing-rod__string { transform-box: view-box; transform-origin: 4px 3px; }
.la-fishing-rod .la-fishing-rod__fx-crank { transform-box: view-box; transform-origin: 18px 18px; }
.la-fishing-rod .la-fishing-rod__swing { transform-box: view-box; transform-origin: 8px 15px; }
.la-fishing-rod:hover .la-fishing-rod__whole, .la-fishing-rod.la-on .la-fishing-rod__whole { animation: la-fishing-rod-whole 1.2s steps(1, end) both; }
.la-fishing-rod:hover .la-fishing-rod__fx-gear, .la-fishing-rod.la-on .la-fishing-rod__fx-gear { animation: la-fishing-rod-fx-gear 1.2s steps(1, end) both; }
.la-fishing-rod:hover .la-fishing-rod__rod, .la-fishing-rod.la-on .la-fishing-rod__rod { animation: la-fishing-rod-rod 1.2s both; }
.la-fishing-rod:hover .la-fishing-rod__tip, .la-fishing-rod.la-on .la-fishing-rod__tip { animation: la-fishing-rod-tip 1.2s both; }
.la-fishing-rod:hover .la-fishing-rod__string, .la-fishing-rod.la-on .la-fishing-rod__string { animation: la-fishing-rod-string 1.2s both; }
.la-fishing-rod:hover .la-fishing-rod__reel, .la-fishing-rod.la-on .la-fishing-rod__reel { animation: la-fishing-rod-reel 1.2s both; }
.la-fishing-rod:hover .la-fishing-rod__fx-fish, .la-fishing-rod.la-on .la-fishing-rod__fx-fish { animation: la-fishing-rod-fx-fish 1.2s both; }
.la-fishing-rod:hover .la-fishing-rod__swing, .la-fishing-rod.la-on .la-fishing-rod__swing { animation: la-fishing-rod-swing 1.2s both; }
.la-fishing-rod:hover .la-fishing-rod__fx-crank, .la-fishing-rod.la-on .la-fishing-rod__fx-crank { animation: la-fishing-rod-fx-crank 1.2s both; }
@keyframes la-fishing-rod-whole { 0% { opacity: 1; } 2% { opacity: 0; } 96%, 100% { opacity: 1; } }
@keyframes la-fishing-rod-fx-gear { 0% { opacity: 0; } 2% { opacity: 1; } 96%, 100% { opacity: 0; } }
@keyframes la-fishing-rod-rod {
  0% { transform: none; }
  17% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27% { transform: rotate(-5deg); }
  33% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44% { transform: none; }
  100% { transform: none; }
}
@keyframes la-fishing-rod-tip {
  0% { transform: none; }
  17% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27% { transform: translate(-1.7px, 1.4px); }
  33% { transform: translate(-1.7px, 1.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44% { transform: none; }
  100% { transform: none; }
}
@keyframes la-fishing-rod-string {
  0% { transform: none; }
  33% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52% { transform: scaleY(.42); }
  74% { transform: scaleY(.42); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95% { transform: none; }
  100% { transform: none; }
}
@keyframes la-fishing-rod-reel {
  0% { transform: none; }
  33% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52% { transform: translateY(-6.96px); }
  74% { transform: translateY(-6.96px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95% { transform: none; }
  100% { transform: none; }
}
@keyframes la-fishing-rod-fx-fish {
  0% { opacity: 0; transform: translate(0px, 13px); animation-timing-function: steps(1, end); }
  2% { opacity: 1; transform: translate(0px, 13px); animation-timing-function: ease-out; }
  17% { opacity: 1; transform: translate(0px, 0px); }
  70% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86% { opacity: 1; transform: translate(0px, 18px); animation-timing-function: steps(1, end); }
  86.1% { opacity: 0; transform: translate(0px, 18px); }
  100% { opacity: 0; transform: translate(0px, 18px); }
}
@keyframes la-fishing-rod-swing {
  0% { transform: none; }
  18% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26% { transform: rotate(-8deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  48% { transform: rotate(-22deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  56% { transform: rotate(16deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  64% { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  70% { transform: none; }
  100% { transform: none; }
}
@keyframes la-fishing-rod-fx-crank {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  30% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54% { opacity: 1; transform: rotate(-720deg); animation-timing-function: steps(1, end); }
  62% { opacity: 0; transform: rotate(-720deg); }
  100% { opacity: 0; transform: rotate(-720deg); }
}
@media (prefers-reduced-motion: reduce) { .la-fishing-rod .la-fishing-rod__whole, .la-fishing-rod .la-fishing-rod__fx-gear, .la-fishing-rod .la-fishing-rod__rod, .la-fishing-rod .la-fishing-rod__tip, .la-fishing-rod .la-fishing-rod__string, .la-fishing-rod .la-fishing-rod__reel, .la-fishing-rod .la-fishing-rod__fx-fish, .la-fishing-rod .la-fishing-rod__swing, .la-fishing-rod .la-fishing-rod__fx-crank { animation: none !important; } }
`

export function FishingRodIcon({ size = 24, animate, className, ...props }: FishingRodIconProps) {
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
      className={`la-fishing-rod${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-fishing-rod__whole">
        <path d="M4 11h1" />
        <path d="M8 15a2 2 0 0 1-4 0V3a1 1 0 0 1 1-1h.5C14 2 20 9 20 18v4" />
      </g>
      <circle cx="18" cy="18" r="2" />
      <path className="la-fishing-rod__fx-crank" d="M18 18h-4" />
      <g className="la-fishing-rod__fx-gear">
        <path className="la-fishing-rod__rod la-fishing-rod__fx-gear-rod" d="M4 3a1 1 0 0 1 1-1h.5C14 2 20 9 20 18v4" />
        <g className="la-fishing-rod__tip">
          <path className="la-fishing-rod__string la-fishing-rod__fx-gear-string" d="M4 3v12" />
          <g className="la-fishing-rod__reel">
            <path className="la-fishing-rod__fx-gear-hook" d="M4 11h1M8 15a2 2 0 0 1-4 0" />
            <g className="la-fishing-rod__fx-fish">
              <g className="la-fishing-rod__swing">
                <path className="la-fishing-rod__fx-fish-body" fill="currentColor" stroke="none" transform="translate(8 14.5) rotate(90) scale(.85)" d="M0 0C1.5-2.6 5-3 7-.7L9.8-2.7C9.3-.8 9.3.8 9.8 2.7L7 .7C5 3 1.5 2.6 0 0z" />
              </g>
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default FishingRodIcon
