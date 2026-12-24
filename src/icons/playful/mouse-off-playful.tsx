import { type SVGProps, useId } from 'react'

export interface MouseOffPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Mousetrap: the slash pulls out, the mouse heals, and like in mouse two ears and a pair of eyes pop up and the wheel becomes a
// twitching nose; then the slash strikes like a trap, ears and eyes duck back in, the nose runs up again and is the wheel: only a
// computer mouse, switched off.
const css = `
.la-mouse-off-playful .la-mouse-off-playful__fx-whole, .la-mouse-off-playful .la-mouse-off-playful__fx-wheel { opacity: 0; }
.la-mouse-off-playful .la-mouse-off-playful__fx-ear-l, .la-mouse-off-playful .la-mouse-off-playful__fx-ear-r, .la-mouse-off-playful .la-mouse-off-playful__fx-eyes { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-mouse-off-playful:hover .la-mouse-off-playful__knock, .la-mouse-off-playful.la-on .la-mouse-off-playful__knock { animation: la-mouse-off-playful-knock 1.13s both; }
.la-mouse-off-playful:hover .la-mouse-off-playful__cut, .la-mouse-off-playful.la-on .la-mouse-off-playful__cut { animation: la-mouse-off-playful-cut 1.13s both; }
.la-mouse-off-playful:hover .la-mouse-off-playful__fx-whole, .la-mouse-off-playful.la-on .la-mouse-off-playful__fx-whole { animation: la-mouse-off-playful-whole 1.13s both; }
.la-mouse-off-playful:hover .la-mouse-off-playful__fx-ear-l, .la-mouse-off-playful.la-on .la-mouse-off-playful__fx-ear-l { animation: la-mouse-off-playful-ear-l 1.13s both; }
.la-mouse-off-playful:hover .la-mouse-off-playful__fx-ear-r, .la-mouse-off-playful.la-on .la-mouse-off-playful__fx-ear-r { animation: la-mouse-off-playful-ear-r 1.13s both; }
.la-mouse-off-playful:hover .la-mouse-off-playful__fx-wheel, .la-mouse-off-playful.la-on .la-mouse-off-playful__fx-wheel { animation: la-mouse-off-playful-wheel 1.13s both; }
.la-mouse-off-playful:hover .la-mouse-off-playful__nose, .la-mouse-off-playful.la-on .la-mouse-off-playful__nose { animation: la-mouse-off-playful-nose 1.13s both; }
.la-mouse-off-playful:hover .la-mouse-off-playful__look, .la-mouse-off-playful.la-on .la-mouse-off-playful__look { animation: la-mouse-off-playful-look 1.13s both; }
.la-mouse-off-playful:hover .la-mouse-off-playful__fx-eyes, .la-mouse-off-playful.la-on .la-mouse-off-playful__fx-eyes { animation: la-mouse-off-playful-eyes 1.13s both; }
.la-mouse-off-playful:hover .la-mouse-off-playful__slash, .la-mouse-off-playful.la-on .la-mouse-off-playful__slash { animation: la-mouse-off-playful-slash 1.13s both; }
@keyframes la-mouse-off-playful-knock {
  0%, 72% { transform: none; animation-timing-function: linear; }
  79% { transform: translate(.8px, .8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-mouse-off-playful-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  9.73% { opacity: 0; animation-timing-function: steps(1, end); }
  72.57%, 100% { opacity: 1; }
}
@keyframes la-mouse-off-playful-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9.73% { opacity: 1; animation-timing-function: steps(1, end); }
  72.57%, 100% { opacity: 0; }
}
@keyframes la-mouse-off-playful-ear-l {
  0% { opacity: 0; transform: translate(3px, 3px) scale(.3); animation-timing-function: steps(1, end); }
  15.04% { opacity: 1; transform: translate(3px, 3px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.66%, 60% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75%, 100% { opacity: 1; transform: translate(3px, 3px) scale(.3); }
}
@keyframes la-mouse-off-playful-ear-r {
  0% { opacity: 0; transform: translate(-3px, 3px) scale(.3); animation-timing-function: steps(1, end); }
  19.47% { opacity: 1; transform: translate(-3px, 3px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.09%, 60% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75%, 100% { opacity: 1; transform: translate(-3px, 3px) scale(.3); }
}
@keyframes la-mouse-off-playful-wheel {
  0% { opacity: 0; transform: none; stroke-dasharray: 4.2 9; stroke-width: 2; animation-timing-function: steps(1, end); }
  9.73% { opacity: 1; transform: none; stroke-dasharray: 4.2 9; stroke-width: 2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25.66%, 61% { opacity: 1; transform: translateY(8.4px); stroke-dasharray: .6 9; stroke-width: 2.8; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { opacity: 1; transform: none; stroke-dasharray: .35 9; stroke-width: 2; animation-timing-function: steps(1, end); }
  80.1%, 100% { opacity: 0; transform: none; stroke-dasharray: .35 9; stroke-width: 2; }
}
@keyframes la-mouse-off-playful-nose {
  0%, 33.63% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  39.38% { transform: translateY(-1.1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.13% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50.88% { transform: translateY(-1.1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.64%, 100% { transform: none; }
}
@keyframes la-mouse-off-playful-look {
  0%, 33.63% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.94%, 49.56% { transform: translateX(1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.64%, 72.57% { transform: translate(-1.4px, -1px); animation-timing-function: steps(1, end); }
  72.65%, 100% { transform: none; }
}
@keyframes la-mouse-off-playful-eyes {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  22.12% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.97%, 50% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56%, 61% { opacity: 1; transform: scale(1.25); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-mouse-off-playful-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  11.59% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  66.37% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  75.22%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-mouse-off-playful .la-mouse-off-playful__knock, .la-mouse-off-playful .la-mouse-off-playful__cut, .la-mouse-off-playful .la-mouse-off-playful__fx-whole, .la-mouse-off-playful .la-mouse-off-playful__fx-ear-l, .la-mouse-off-playful .la-mouse-off-playful__fx-ear-r, .la-mouse-off-playful .la-mouse-off-playful__fx-wheel, .la-mouse-off-playful .la-mouse-off-playful__nose, .la-mouse-off-playful .la-mouse-off-playful__look, .la-mouse-off-playful .la-mouse-off-playful__fx-eyes, .la-mouse-off-playful .la-mouse-off-playful__slash { animation: none !important; } }
`

export function MouseOffPlayfulIcon({ size = 24, animate, className, ...props }: MouseOffPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const headId = `la-mouse-off-playful-head-${uid}`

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
      className={`la-mouse-off-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={headId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <rect x="5" y="2" width="14" height="20" rx="7" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-mouse-off-playful__knock">
        <g mask={`url(#${headId})`}>
          <circle className="la-mouse-off-playful__fx-ear-l" cx="4.7" cy="5" r="3.1" />
          <circle className="la-mouse-off-playful__fx-ear-r" cx="19.3" cy="5" r="3.1" />
        </g>
        <rect className="la-mouse-off-playful__fx-whole" x="5" y="2" width="14" height="20" rx="7" />
        <g className="la-mouse-off-playful__cut">
          <path d="M12 6v.343" />
          <path d="M18.218 18.218A7 7 0 0 1 5 15V9a7 7 0 0 1 .782-3.218" />
          <path d="M19 13.343V9A7 7 0 0 0 8.56 2.902" />
        </g>
        <g className="la-mouse-off-playful__nose">
          <path className="la-mouse-off-playful__fx-wheel" d="M12 6v4" />
        </g>
        <g className="la-mouse-off-playful__look">
          <circle className="la-mouse-off-playful__fx-eyes" cx="9" cy="10.4" r="1.5" fill="currentColor" stroke="none" />
          <circle className="la-mouse-off-playful__fx-eyes" cx="15" cy="10.4" r="1.5" fill="currentColor" stroke="none" />
        </g>
        <path className="la-mouse-off-playful__slash" pathLength={1} d="M22 22 2 2" />
      </g>
    </svg>
  )
}

export default MouseOffPlayfulIcon
