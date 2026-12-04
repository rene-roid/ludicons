import type { SVGProps } from 'react'

export interface BirdIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Songbird: it crouches on its legs, springs up leaning forward with a flap (the legs trail behind it), lands with a bob on
// bending legs, then lifts its head and chirps twice: the beak snaps open and the wing flicks each time.
// The legs bend by shortening from their tops (a dash), so they always reach from the feet to the body.
// The beak opens as two __fx halves, each the exact segment of the original, hinged at the head.
const css = `
.la-bird .la-bird__hop { transform-box: view-box; transform-origin: 12px 21px; }
.la-bird .la-bird__wing { transform-box: view-box; transform-origin: 7px 18px; }
.la-bird .la-bird__leg-l, .la-bird .la-bird__leg-r { transform-box: fill-box; transform-origin: 50% 0; }
.la-bird .la-bird__fx-upper { transform-box: view-box; transform-origin: 20px 7px; }
.la-bird .la-bird__fx-lower { transform-box: view-box; transform-origin: 20px 8px; }
.la-bird .la-bird__fx-upper, .la-bird .la-bird__fx-lower { opacity: 0; }
.la-bird:hover .la-bird__hop, .la-bird.la-on .la-bird__hop { animation: la-bird-hop 1.25s both; }
.la-bird:hover .la-bird__body, .la-bird.la-on .la-bird__body { animation: la-bird-crouch 1.25s both; }
.la-bird:hover .la-bird__leg-l, .la-bird.la-on .la-bird__leg-l { animation: la-bird-leg-l 1.25s both; }
.la-bird:hover .la-bird__leg-r, .la-bird.la-on .la-bird__leg-r { animation: la-bird-leg-r 1.25s both; }
.la-bird:hover .la-bird__wing, .la-bird.la-on .la-bird__wing { animation: la-bird-flick 1.25s both; }
.la-bird:hover .la-bird__beak, .la-bird.la-on .la-bird__beak { animation: la-bird-hide 1.25s steps(1, end) both; }
.la-bird:hover .la-bird__fx-upper, .la-bird.la-on .la-bird__fx-upper { animation: la-bird-upper 1.25s both; }
.la-bird:hover .la-bird__fx-lower, .la-bird.la-on .la-bird__fx-lower { animation: la-bird-lower 1.25s both; }
@keyframes la-bird-hop {
  0%, 15% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  27% { transform: translateY(-2px) rotate(3deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37% { transform: rotate(-1.5deg); animation-timing-function: ease-out; }
  45% { transform: none; }
  58% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64%, 84% { transform: rotate(-5deg); animation-timing-function: ease-in-out; }
  94%, 100% { transform: none; }
}
@keyframes la-bird-crouch {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  17%, 37% { transform: none; animation-timing-function: ease-out; }
  43% { transform: translateY(1.3px); animation-timing-function: ease-in-out; }
  51% { transform: none; animation-timing-function: ease-in-out; }
  57% { transform: translateY(.5px); animation-timing-function: ease-in-out; }
  63%, 100% { transform: none; }
}
@keyframes la-bird-leg-l {
  0% { transform: none; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  12% { transform: none; stroke-dasharray: .65 2; stroke-dashoffset: -.4; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  17% { transform: none; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: ease-out; }
  25% { transform: rotate(30deg); stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  33% { transform: rotate(-6deg); stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: ease-out; }
  37% { transform: none; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: ease-out; }
  43% { transform: none; stroke-dasharray: .6167 2; stroke-dashoffset: -.4333; animation-timing-function: ease-in-out; }
  51% { transform: none; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  57% { transform: none; stroke-dasharray: .8833 2; stroke-dashoffset: -.1667; animation-timing-function: ease-in-out; }
  63%, 100% { transform: none; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-bird-leg-r {
  0% { transform: none; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  12% { transform: none; stroke-dasharray: .6808 2; stroke-dashoffset: -.3692; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  17% { transform: none; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: ease-out; }
  25% { transform: rotate(26deg); stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  33% { transform: rotate(-6deg); stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: ease-out; }
  37% { transform: none; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: ease-out; }
  43% { transform: none; stroke-dasharray: .65 2; stroke-dashoffset: -.4; animation-timing-function: ease-in-out; }
  51% { transform: none; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  57% { transform: none; stroke-dasharray: .8962 2; stroke-dashoffset: -.1538; animation-timing-function: ease-in-out; }
  63%, 100% { transform: none; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-bird-flick {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21% { transform: rotate(14deg); animation-timing-function: ease-in-out; }
  31% { transform: rotate(-3deg); animation-timing-function: ease-in-out; }
  38%, 64% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  67% { transform: rotate(12deg); animation-timing-function: ease-in; }
  71%, 74% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  77% { transform: rotate(12deg); animation-timing-function: ease-in; }
  81% { transform: rotate(-2deg); animation-timing-function: ease-in-out; }
  86%, 100% { transform: none; }
}
@keyframes la-bird-hide {
  0%, 63% { opacity: 1; }
  63.5%, 83% { opacity: 0; }
  83.5%, 100% { opacity: 1; }
}
@keyframes la-bird-upper {
  0%, 63% { opacity: 0; transform: none; }
  63.5%, 64% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  67% { opacity: 1; transform: rotate(-34deg); animation-timing-function: ease-in; }
  71%, 74% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  77% { opacity: 1; transform: rotate(-34deg); animation-timing-function: ease-in; }
  81%, 83% { opacity: 1; transform: none; }
  83.5%, 100% { opacity: 0; transform: none; }
}
@keyframes la-bird-lower {
  0%, 63% { opacity: 0; transform: none; }
  63.5%, 64% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  67% { opacity: 1; transform: rotate(30deg); animation-timing-function: ease-in; }
  71%, 74% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  77% { opacity: 1; transform: rotate(30deg); animation-timing-function: ease-in; }
  81%, 83% { opacity: 1; transform: none; }
  83.5%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bird .la-bird__hop, .la-bird .la-bird__body, .la-bird .la-bird__leg-l, .la-bird .la-bird__leg-r, .la-bird .la-bird__wing, .la-bird .la-bird__beak, .la-bird .la-bird__fx-upper, .la-bird .la-bird__fx-lower { animation: none !important; } }
`

export function BirdIcon({ size = 24, animate, className, ...props }: BirdIconProps) {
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
      className={`la-bird${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bird__hop">
        <g className="la-bird__body">
          <path d="M16 7h.01" />
          <path d="M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20" />
          <path className="la-bird__beak" d="m20 7 2 .5-2 .5" />
          <path className="la-bird__fx-upper" d="M20 7l2 .5" />
          <path className="la-bird__fx-lower" d="M22 7.5 20 8" />
          <path className="la-bird__wing" d="M7 18a6 6 0 0 0 3.84-10.61" />
        </g>
        <path className="la-bird__leg la-bird__leg-l" pathLength={1} d="M10 18v3" />
        <path className="la-bird__leg la-bird__leg-r" pathLength={1} d="M14 17.75V21" />
      </g>
    </svg>
  )
}

export default BirdIcon
