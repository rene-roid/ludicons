import { type SVGProps, useId } from 'react'

export interface RefreshCwOffPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Too late: the slash pulls out, the ring heals and a flower stands in the middle and wilts, like in refresh-cw; the arrows wind back and start to turn,
// but half way round the slash strikes down, stops them dead and does away with the flower.
// Half a turn of the healed ring looks the same as rest, so the angle is dropped in the very step in which the cuts open again.
const css = `
.la-refresh-cw-off-playful .la-refresh-cw-off-playful__fx-heal, .la-refresh-cw-off-playful .la-refresh-cw-off-playful__fx-stem { opacity: 0; }
.la-refresh-cw-off-playful .la-refresh-cw-off-playful__fit, .la-refresh-cw-off-playful .la-refresh-cw-off-playful__spin { transform-box: view-box; transform-origin: 12px 12px; }
.la-refresh-cw-off-playful .la-refresh-cw-off-playful__fx-bloom { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-refresh-cw-off-playful .la-refresh-cw-off-playful__fx-leaf { opacity: 0; transform-box: view-box; transform-origin: 12px 15.4px; }
.la-refresh-cw-off-playful .la-refresh-cw-off-playful__fx-stem-j { transform-box: view-box; }
.la-refresh-cw-off-playful .la-refresh-cw-off-playful__fx-flower { transform: scale(0); transform-box: view-box; transform-origin: 12px 15.6px; }
.la-refresh-cw-off-playful:hover .la-refresh-cw-off-playful__fx-flower, .la-refresh-cw-off-playful.la-on .la-refresh-cw-off-playful__fx-flower { animation: la-refresh-cw-off-playful-flower 1.09s both; }
.la-refresh-cw-off-playful:hover .la-refresh-cw-off-playful__knock, .la-refresh-cw-off-playful.la-on .la-refresh-cw-off-playful__knock { animation: la-refresh-cw-off-playful-knock 1.09s both; }
.la-refresh-cw-off-playful:hover .la-refresh-cw-off-playful__fx-heal, .la-refresh-cw-off-playful.la-on .la-refresh-cw-off-playful__fx-heal { animation: la-refresh-cw-off-playful-heal 1.09s both; }
.la-refresh-cw-off-playful:hover .la-refresh-cw-off-playful__fit, .la-refresh-cw-off-playful.la-on .la-refresh-cw-off-playful__fit { animation: la-refresh-cw-off-playful-fit 1.09s both; }
.la-refresh-cw-off-playful:hover .la-refresh-cw-off-playful__spin, .la-refresh-cw-off-playful.la-on .la-refresh-cw-off-playful__spin { animation: la-refresh-cw-off-playful-spin 1.09s both; }
.la-refresh-cw-off-playful:hover .la-refresh-cw-off-playful__fx-stem, .la-refresh-cw-off-playful.la-on .la-refresh-cw-off-playful__fx-stem { animation: la-refresh-cw-off-playful-stem 1.09s both; }
.la-refresh-cw-off-playful:hover .la-refresh-cw-off-playful__fx-bloom, .la-refresh-cw-off-playful.la-on .la-refresh-cw-off-playful__fx-bloom { animation: la-refresh-cw-off-playful-bloom 1.09s both; }
.la-refresh-cw-off-playful:hover .la-refresh-cw-off-playful__fx-leaf, .la-refresh-cw-off-playful.la-on .la-refresh-cw-off-playful__fx-leaf { animation: la-refresh-cw-off-playful-leaf 1.09s both; }
.la-refresh-cw-off-playful:hover .la-refresh-cw-off-playful__slash, .la-refresh-cw-off-playful.la-on .la-refresh-cw-off-playful__slash { animation: la-refresh-cw-off-playful-slash 1.09s both; }
.la-refresh-cw-off-playful:hover .la-refresh-cw-off-playful__fx-stem-j, .la-refresh-cw-off-playful.la-on .la-refresh-cw-off-playful__fx-stem-j { animation: la-refresh-cw-off-playful-wilt 1.09s both; }
@keyframes la-refresh-cw-off-playful-knock {
  0%, 67% { transform: none; animation-timing-function: linear; }
  72% { transform: translate(.8px, .8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-refresh-cw-off-playful-heal {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.26% { opacity: 1; animation-timing-function: steps(1, end); }
  68.81%, 100% { opacity: 0; }
}
@keyframes la-refresh-cw-off-playful-fit {
  0%, 22.02% { transform: none; animation-timing-function: ease-in-out; }
  36.7%, 54.13% { transform: scale(.86); animation-timing-function: ease-in-out; }
  68.81%, 100% { transform: none; }
}
@keyframes la-refresh-cw-off-playful-spin {
  0%, 22.02% { transform: none; animation-timing-function: ease-in-out; }
  36.7% { transform: rotate(-35deg); animation-timing-function: cubic-bezier(.5, 0, .6, .9); }
  68.81% { transform: rotate(180deg); animation-timing-function: steps(1, end); }
  68.9%, 100% { transform: none; }
}
@keyframes la-refresh-cw-off-playful-stem {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.09% { opacity: 1; animation-timing-function: steps(1, end); }
  68.81%, 100% { opacity: 0; }
}
@keyframes la-refresh-cw-off-playful-bloom {
  0% { opacity: 0; transform: translate(12px, 15px) scale(0.2) rotate(0deg); animation-timing-function: steps(1, end); }
  10.09% { opacity: 1; transform: translate(12px, 15px) scale(0.2) rotate(0deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.94%, 23.85% { opacity: 1; transform: translate(12px, 10.2px) scale(1) rotate(0deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.28%, 68.72% { opacity: 1; transform: translate(14.2px, 12.4px) scale(0.6) rotate(150deg); animation-timing-function: steps(1, end); }
  68.81%, 100% { opacity: 0; transform: translate(12px, 15px) scale(0.2) rotate(0deg); }
}
@keyframes la-refresh-cw-off-playful-leaf {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  10.09% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.94%, 23.85% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.28%, 59.54% { opacity: 1; transform: rotate(50deg) scale(.7); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68.72% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  68.81%, 100% { opacity: 0; transform: scale(.2); }
}
@keyframes la-refresh-cw-off-playful-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11.93% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  12.02% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  58.72% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  68.81%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-refresh-cw-off-playful-wilt {
  0%, 23.85% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.28%, 100% { transform: rotate(33deg); }
}
@keyframes la-refresh-cw-off-playful-flower {
  0%, 53% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-refresh-cw-off-playful .la-refresh-cw-off-playful__fx-flower, .la-refresh-cw-off-playful .la-refresh-cw-off-playful__knock, .la-refresh-cw-off-playful .la-refresh-cw-off-playful__fx-heal, .la-refresh-cw-off-playful .la-refresh-cw-off-playful__fit, .la-refresh-cw-off-playful .la-refresh-cw-off-playful__spin, .la-refresh-cw-off-playful .la-refresh-cw-off-playful__fx-stem, .la-refresh-cw-off-playful .la-refresh-cw-off-playful__fx-bloom, .la-refresh-cw-off-playful .la-refresh-cw-off-playful__fx-leaf, .la-refresh-cw-off-playful .la-refresh-cw-off-playful__slash, .la-refresh-cw-off-playful .la-refresh-cw-off-playful__fx-stem-j { animation: none !important; } }
`

export function RefreshCwOffPlayfulIcon({ size = 24, animate, className, ...props }: RefreshCwOffPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const flowerId = `la-refresh-cw-off-playful-flower-${uid}`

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
      className={`la-refresh-cw-off-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={flowerId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <circle className="la-refresh-cw-off-playful__fx-bloom" r=".8" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-refresh-cw-off-playful__knock">
        <g className="la-refresh-cw-off-playful__fit">
          <g className="la-refresh-cw-off-playful__spin">
            <path d="m21 8-2.26-2.26A9.75 9.75 0 0 0 12 3c-1 0-1.97.16-2.87.47" />
            <path d="M8 16H3v5" />
            <path d="M3 12c0-2.49 1-4.74 2.64-6.36" />
            <path d="m3 16 2.26 2.26A9.75 9.75 0 0 0 12 21c2.49 0 4.74-1 6.36-2.64" />
            <path d="M21 12c0 1-.16 1.97-.47 2.87" />
            <path d="M21 3v5h-5" />
            <path className="la-refresh-cw-off-playful__fx-heal" d="M5.64 5.64A9 9 0 0 1 9.13 3.47M18.36 18.36A9 9 0 0 0 20.53 14.87" />
          </g>
        </g>
        <g className="la-refresh-cw-off-playful__fx-flower" mask={`url(#${flowerId})`}>
        <g className="la-refresh-cw-off-playful__fx-stem" strokeWidth={1.5}>
          <path className="la-refresh-cw-off-playful__fx-stem-s" d="M12 15.6v-3" />
          <g className="la-refresh-cw-off-playful__fx-stem-j" style={{ transformOrigin: '12px 12.6px' }}>
            <path className="la-refresh-cw-off-playful__fx-stem-s" d="M12 12.6v-.65" />
            <g className="la-refresh-cw-off-playful__fx-stem-j" style={{ transformOrigin: '12px 11.95px' }}>
              <path className="la-refresh-cw-off-playful__fx-stem-s" d="M12 11.95v-.65" />
              <g className="la-refresh-cw-off-playful__fx-stem-j" style={{ transformOrigin: '12px 11.3px' }}>
                <path className="la-refresh-cw-off-playful__fx-stem-s" d="M12 11.3v-.65" />
                <g className="la-refresh-cw-off-playful__fx-stem-j" style={{ transformOrigin: '12px 10.65px' }}>
                  <path className="la-refresh-cw-off-playful__fx-stem-s" d="M12 10.65v-.65" />
                </g>
              </g>
            </g>
          </g>
        </g>
        <path className="la-refresh-cw-off-playful__fx-leaf" fill="currentColor" stroke="none" d="M12 15.4c0-1.5 1.1-2.4 2.9-2.4 0 1.7-1.2 2.5-2.9 2.4z" />
        <path className="la-refresh-cw-off-playful__fx-bloom" fill="currentColor" stroke="none" d="M1.25 -1.50a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0zM2.68 -0.46a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0zM2.13 1.21a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0zM0.37 1.21a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0zM-0.18 -0.46a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0z" />
      </g>
        <path className="la-refresh-cw-off-playful__slash" pathLength={1} d="M22 22 2 2" />
      </g>
    </svg>
  )
}

export default RefreshCwOffPlayfulIcon
