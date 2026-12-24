import type { SVGProps } from 'react'

export interface KazakhTengePlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tenge means a pair of scales, and that is what it turns into: the lower bar drops to the floor as the foot, two pans
// unfold from the ends of the beam, a coin lands on one and tips it, a second lands on the other and it balances.
const css = `
.la-kazakh-tenge-playful { overflow: visible; }
.la-kazakh-tenge-playful .la-kazakh-tenge-playful__beam { transform-box: view-box; transform-origin: 12px 4px; }
.la-kazakh-tenge-playful .la-kazakh-tenge-playful__fx-rig { opacity: 0; }
.la-kazakh-tenge-playful .la-kazakh-tenge-playful__fx-rig-l { transform-box: view-box; transform-origin: 6px 4px; }
.la-kazakh-tenge-playful .la-kazakh-tenge-playful__fx-rig-r { transform-box: view-box; transform-origin: 18px 4px; }
.la-kazakh-tenge-playful .la-kazakh-tenge-playful__fx-coinl, .la-kazakh-tenge-playful .la-kazakh-tenge-playful__fx-coinr { opacity: 0; }
.la-kazakh-tenge-playful:hover .la-kazakh-tenge-playful__beam, .la-kazakh-tenge-playful.la-on .la-kazakh-tenge-playful__beam { animation: la-kazakh-tenge-playful-beam 1.25s both; }
.la-kazakh-tenge-playful:hover .la-kazakh-tenge-playful__foot, .la-kazakh-tenge-playful.la-on .la-kazakh-tenge-playful__foot { animation: la-kazakh-tenge-playful-foot 1.25s both; }
.la-kazakh-tenge-playful:hover .la-kazakh-tenge-playful__fx-rig, .la-kazakh-tenge-playful.la-on .la-kazakh-tenge-playful__fx-rig { animation: la-kazakh-tenge-playful-fx-rig 1.25s steps(1, end) both; }
.la-kazakh-tenge-playful:hover .la-kazakh-tenge-playful__fx-rig-l, .la-kazakh-tenge-playful.la-on .la-kazakh-tenge-playful__fx-rig-l { animation: la-kazakh-tenge-playful-fx-rig-l 1.25s both; }
.la-kazakh-tenge-playful:hover .la-kazakh-tenge-playful__fx-rig-r, .la-kazakh-tenge-playful.la-on .la-kazakh-tenge-playful__fx-rig-r { animation: la-kazakh-tenge-playful-fx-rig-r 1.25s both; }
.la-kazakh-tenge-playful:hover .la-kazakh-tenge-playful__tipl, .la-kazakh-tenge-playful.la-on .la-kazakh-tenge-playful__tipl { animation: la-kazakh-tenge-playful-tipl 1.25s both; }
.la-kazakh-tenge-playful:hover .la-kazakh-tenge-playful__tipr, .la-kazakh-tenge-playful.la-on .la-kazakh-tenge-playful__tipr { animation: la-kazakh-tenge-playful-tipr 1.25s both; }
.la-kazakh-tenge-playful:hover .la-kazakh-tenge-playful__fx-coinl, .la-kazakh-tenge-playful.la-on .la-kazakh-tenge-playful__fx-coinl { animation: la-kazakh-tenge-playful-fx-coinl 1.25s steps(1, end) both; }
.la-kazakh-tenge-playful:hover .la-kazakh-tenge-playful__fx-coinr, .la-kazakh-tenge-playful.la-on .la-kazakh-tenge-playful__fx-coinr { animation: la-kazakh-tenge-playful-fx-coinr 1.25s steps(1, end) both; }
.la-kazakh-tenge-playful:hover .la-kazakh-tenge-playful__fx-coinl-in, .la-kazakh-tenge-playful.la-on .la-kazakh-tenge-playful__fx-coinl-in { animation: la-kazakh-tenge-playful-fx-coinl-in 1.25s both; }
.la-kazakh-tenge-playful:hover .la-kazakh-tenge-playful__fx-coinr-in, .la-kazakh-tenge-playful.la-on .la-kazakh-tenge-playful__fx-coinr-in { animation: la-kazakh-tenge-playful-fx-coinr-in 1.25s both; }
@keyframes la-kazakh-tenge-playful-beam {
  0% { transform: none; animation-timing-function: steps(1, end); }
  31.2% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.4% { transform: rotate(-17deg); animation-timing-function: steps(1, end); }
  50.4% { transform: rotate(-17deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.8%, 100% { transform: none; }
}
@keyframes la-kazakh-tenge-playful-foot {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  10.4% { transform: translateY(12px); animation-timing-function: steps(1, end); }
  82.4% { transform: translateY(12px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-kazakh-tenge-playful-fx-rig {
  0% { opacity: 0; }
  9.6% { opacity: 1; }
  82.4%, 100% { opacity: 0; }
}
@keyframes la-kazakh-tenge-playful-fx-rig-l {
  0% { transform: scale(.3); animation-timing-function: steps(1, end); }
  9.6% { transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.2% { transform: none; animation-timing-function: steps(1, end); }
  75.2% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82.4%, 100% { transform: scale(.3); }
}
@keyframes la-kazakh-tenge-playful-fx-rig-r {
  0% { transform: scale(.3); animation-timing-function: steps(1, end); }
  9.6% { transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.2% { transform: none; animation-timing-function: steps(1, end); }
  75.2% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82.4%, 100% { transform: scale(.3); }
}
@keyframes la-kazakh-tenge-playful-tipl {
  0% { transform: none; animation-timing-function: steps(1, end); }
  31.2% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.4% { transform: translate(0.26px, 1.75px); animation-timing-function: steps(1, end); }
  50.4% { transform: translate(0.26px, 1.75px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.8%, 100% { transform: none; }
}
@keyframes la-kazakh-tenge-playful-tipr {
  0% { transform: none; animation-timing-function: steps(1, end); }
  31.2% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.4% { transform: translate(-0.26px, -1.75px); animation-timing-function: steps(1, end); }
  50.4% { transform: translate(-0.26px, -1.75px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.8%, 100% { transform: none; }
}
@keyframes la-kazakh-tenge-playful-fx-coinl {
  0% { opacity: 0; }
  20% { opacity: 1; }
  76.8%, 100% { opacity: 0; }
}
@keyframes la-kazakh-tenge-playful-fx-coinr {
  0% { opacity: 0; }
  39.2% { opacity: 1; }
  76.8%, 100% { opacity: 0; }
}
@keyframes la-kazakh-tenge-playful-fx-coinl-in {
  0% { transform: translateY(-13px); animation-timing-function: steps(1, end); }
  20% { transform: translateY(-13px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  31.2%, 100% { transform: none; }
}
@keyframes la-kazakh-tenge-playful-fx-coinr-in {
  0% { transform: translateY(-13px); animation-timing-function: steps(1, end); }
  39.2% { transform: translateY(-13px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50.4%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-kazakh-tenge-playful .la-kazakh-tenge-playful__beam, .la-kazakh-tenge-playful .la-kazakh-tenge-playful__foot, .la-kazakh-tenge-playful .la-kazakh-tenge-playful__fx-rig, .la-kazakh-tenge-playful .la-kazakh-tenge-playful__fx-rig-l, .la-kazakh-tenge-playful .la-kazakh-tenge-playful__fx-rig-r, .la-kazakh-tenge-playful .la-kazakh-tenge-playful__tipl, .la-kazakh-tenge-playful .la-kazakh-tenge-playful__tipr, .la-kazakh-tenge-playful .la-kazakh-tenge-playful__fx-coinl, .la-kazakh-tenge-playful .la-kazakh-tenge-playful__fx-coinr, .la-kazakh-tenge-playful .la-kazakh-tenge-playful__fx-coinl-in, .la-kazakh-tenge-playful .la-kazakh-tenge-playful__fx-coinr-in { animation: none !important; } }
`

export function KazakhTengePlayfulIcon({ size = 24, animate, className, ...props }: KazakhTengePlayfulIconProps) {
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
      className={`la-kazakh-tenge-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12 8v12" />
      <path className="la-kazakh-tenge-playful__beam" d="M6 4h12" />
      <path className="la-kazakh-tenge-playful__foot" d="M6 8h12" />
      <g className="la-kazakh-tenge-playful__fx-rig">
        <path className="la-kazakh-tenge-playful__fx-rig-art" d="M12 4v4" />
        <g className="la-kazakh-tenge-playful__tipl">
          <g className="la-kazakh-tenge-playful__fx-rig-l">
            <path className="la-kazakh-tenge-playful__fx-rig-l-art" strokeWidth={1.2} d="m2.8 12.5L6 4l3.2 8.5" />
            <path className="la-kazakh-tenge-playful__fx-rig-l-art" fill="currentColor" strokeWidth={1} d="M2.3 12.9h7.4a3.7 3.3 0 0 1-7.4 0z" />
          </g>
        </g>
        <g className="la-kazakh-tenge-playful__tipr">
          <g className="la-kazakh-tenge-playful__fx-rig-r">
            <path className="la-kazakh-tenge-playful__fx-rig-r-art" strokeWidth={1.2} d="m14.8 12.5L18 4l3.2 8.5" />
            <path className="la-kazakh-tenge-playful__fx-rig-r-art" fill="currentColor" strokeWidth={1} d="M14.3 12.9h7.4a3.7 3.3 0 0 1-7.4 0z" />
          </g>
        </g>
      </g>
      <g className="la-kazakh-tenge-playful__fx-coinl"><g className="la-kazakh-tenge-playful__tipl"><circle className="la-kazakh-tenge-playful__fx-coinl-in" cx="6" cy="10" r="2.2" fill="currentColor" stroke="none" /></g></g>
      <g className="la-kazakh-tenge-playful__fx-coinr"><g className="la-kazakh-tenge-playful__tipr"><circle className="la-kazakh-tenge-playful__fx-coinr-in" cx="18" cy="10" r="2.2" fill="currentColor" stroke="none" /></g></g>
    </svg>
  )
}

export default KazakhTengePlayfulIcon
