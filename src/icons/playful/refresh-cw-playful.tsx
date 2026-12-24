import { type SVGProps, useId } from 'react'

export interface RefreshCwPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Good as new: there is a flower in the middle, and it wilts, its head hanging down; the arrows wind back, whirl once right round, and up comes the stem
// and the flower is in full bloom again, fresh as the morning. Then it is gone.
// The arrows draw in a little while they whirl, so their heads stay inside the frame and clear of the flower.
const css = `
.la-refresh-cw-playful .la-refresh-cw-playful__fit, .la-refresh-cw-playful .la-refresh-cw-playful__spin { transform-box: view-box; transform-origin: 12px 12px; }
.la-refresh-cw-playful .la-refresh-cw-playful__fx-stem { opacity: 0; }
.la-refresh-cw-playful .la-refresh-cw-playful__fx-bloom { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-refresh-cw-playful .la-refresh-cw-playful__fx-leaf { opacity: 0; transform-box: view-box; transform-origin: 12px 15.4px; }
.la-refresh-cw-playful .la-refresh-cw-playful__fx-stem-j { transform-box: view-box; }
.la-refresh-cw-playful:hover .la-refresh-cw-playful__fit, .la-refresh-cw-playful.la-on .la-refresh-cw-playful__fit { animation: la-refresh-cw-playful-fit 1.5s both; }
.la-refresh-cw-playful:hover .la-refresh-cw-playful__spin, .la-refresh-cw-playful.la-on .la-refresh-cw-playful__spin { animation: la-refresh-cw-playful-spin 1.5s both; }
.la-refresh-cw-playful:hover .la-refresh-cw-playful__fx-stem, .la-refresh-cw-playful.la-on .la-refresh-cw-playful__fx-stem { animation: la-refresh-cw-playful-stem 1.5s both; }
.la-refresh-cw-playful:hover .la-refresh-cw-playful__fx-bloom, .la-refresh-cw-playful.la-on .la-refresh-cw-playful__fx-bloom { animation: la-refresh-cw-playful-bloom 1.5s both; }
.la-refresh-cw-playful:hover .la-refresh-cw-playful__fx-leaf, .la-refresh-cw-playful.la-on .la-refresh-cw-playful__fx-leaf { animation: la-refresh-cw-playful-leaf 1.5s both; }
.la-refresh-cw-playful:hover .la-refresh-cw-playful__fx-stem-j, .la-refresh-cw-playful.la-on .la-refresh-cw-playful__fx-stem-j { animation: la-refresh-cw-playful-wilt 1.5s both; }
@keyframes la-refresh-cw-playful-fit {
  0%, 15.33% { transform: none; animation-timing-function: ease-in-out; }
  29.33%, 51.33% { transform: scale(.86); animation-timing-function: ease-in-out; }
  64%, 100% { transform: none; }
}
@keyframes la-refresh-cw-playful-spin {
  0%, 15.33% { transform: none; animation-timing-function: ease-in-out; }
  29.33% { transform: rotate(-35deg); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  66.67% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  66.73%, 100% { transform: none; }
}
@keyframes la-refresh-cw-playful-stem {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.67% { opacity: 1; animation-timing-function: steps(1, end); }
  93.4%, 100% { opacity: 0; }
}
@keyframes la-refresh-cw-playful-bloom {
  0% { opacity: 0; transform: translate(12px, 15px) scale(0.2) rotate(0deg); animation-timing-function: steps(1, end); }
  2.67% { opacity: 1; transform: translate(12px, 15px) scale(0.2) rotate(0deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12%, 16% { opacity: 1; transform: translate(12px, 10.2px) scale(1) rotate(0deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.67%, 53.33% { opacity: 1; transform: translate(14.2px, 12.4px) scale(0.6) rotate(150deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.67% { opacity: 1; transform: translate(12px, 10.2px) scale(1.15) rotate(0deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.33%, 86.67% { opacity: 1; transform: translate(12px, 10.2px) scale(1) rotate(0deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  93.33% { opacity: 1; transform: translate(12px, 15px) scale(0.2) rotate(0deg); animation-timing-function: steps(1, end); }
  93.4%, 100% { opacity: 0; transform: translate(12px, 15px) scale(0.2) rotate(0deg); }
}
@keyframes la-refresh-cw-playful-leaf {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  2.67% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12%, 16% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.67%, 53.33% { opacity: 1; transform: rotate(50deg) scale(.7); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.67%, 86.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  93.33% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  93.4%, 100% { opacity: 0; transform: scale(.2); }
}
@keyframes la-refresh-cw-playful-wilt {
  0%, 16% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.67%, 53.33% { transform: rotate(33deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.67%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-refresh-cw-playful .la-refresh-cw-playful__fit, .la-refresh-cw-playful .la-refresh-cw-playful__spin, .la-refresh-cw-playful .la-refresh-cw-playful__fx-stem, .la-refresh-cw-playful .la-refresh-cw-playful__fx-bloom, .la-refresh-cw-playful .la-refresh-cw-playful__fx-leaf, .la-refresh-cw-playful .la-refresh-cw-playful__fx-stem-j { animation: none !important; } }
`

export function RefreshCwPlayfulIcon({ size = 24, animate, className, ...props }: RefreshCwPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const flowerId = `la-refresh-cw-playful-flower-${uid}`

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
      className={`la-refresh-cw-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={flowerId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <circle className="la-refresh-cw-playful__fx-bloom" r=".8" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-refresh-cw-playful__fit">
        <g className="la-refresh-cw-playful__spin">
          <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
          <path d="M21 3v5h-5" />
          <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
          <path d="M8 16H3v5" />
        </g>
      </g>
      <g mask={`url(#${flowerId})`}>
        <g className="la-refresh-cw-playful__fx-stem" strokeWidth={1.5}>
          <path className="la-refresh-cw-playful__fx-stem-s" d="M12 15.6v-3" />
          <g className="la-refresh-cw-playful__fx-stem-j" style={{ transformOrigin: '12px 12.6px' }}>
            <path className="la-refresh-cw-playful__fx-stem-s" d="M12 12.6v-.65" />
            <g className="la-refresh-cw-playful__fx-stem-j" style={{ transformOrigin: '12px 11.95px' }}>
              <path className="la-refresh-cw-playful__fx-stem-s" d="M12 11.95v-.65" />
              <g className="la-refresh-cw-playful__fx-stem-j" style={{ transformOrigin: '12px 11.3px' }}>
                <path className="la-refresh-cw-playful__fx-stem-s" d="M12 11.3v-.65" />
                <g className="la-refresh-cw-playful__fx-stem-j" style={{ transformOrigin: '12px 10.65px' }}>
                  <path className="la-refresh-cw-playful__fx-stem-s" d="M12 10.65v-.65" />
                </g>
              </g>
            </g>
          </g>
        </g>
        <path className="la-refresh-cw-playful__fx-leaf" fill="currentColor" stroke="none" d="M12 15.4c0-1.5 1.1-2.4 2.9-2.4 0 1.7-1.2 2.5-2.9 2.4z" />
        <path className="la-refresh-cw-playful__fx-bloom" fill="currentColor" stroke="none" d="M1.25 -1.50a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0zM2.68 -0.46a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0zM2.13 1.21a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0zM0.37 1.21a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0zM-0.18 -0.46a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0z" />
      </g>
    </svg>
  )
}

export default RefreshCwPlayfulIcon
