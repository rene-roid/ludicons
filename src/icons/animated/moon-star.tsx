import { type SVGProps, useId } from 'react'

export interface MoonStarIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The moon waxes and drowns out its star: the shadow slides off to a full moon, craters and all, and the star spins down and goes out
// in its light; then the shadow slides back over it and in the dark the star flares up again.
// The shadow is a real disc: the moon's rim shows only outside it, the shadow's own edge only inside the moon, and two round
// tips ride along where the edges cross. Each crater shows once that edge is well past it.
const css = `
.la-moon-star .la-moon-star__fx-moon, .la-moon-star .la-moon-star__fx-shadow, .la-moon-star .la-moon-star__fx-tip-a, .la-moon-star .la-moon-star__fx-tip-b, .la-moon-star .la-moon-star__fx-crater-a, .la-moon-star .la-moon-star__fx-crater-b { opacity: 0; }
.la-moon-star .la-moon-star__star { transform-box: view-box; transform-origin: 20px 5px; }
.la-moon-star:hover .la-moon-star__moon, .la-moon-star.la-on .la-moon-star__moon { animation: la-moon-star-hide 1.2s steps(1, end) both; }
.la-moon-star:hover .la-moon-star__fx-moon, .la-moon-star.la-on .la-moon-star__fx-moon { animation: la-moon-star-show 1.2s steps(1, end) both; }
.la-moon-star:hover .la-moon-star__fx-shadow, .la-moon-star.la-on .la-moon-star__fx-shadow { animation: la-moon-star-show 1.2s steps(1, end) both, la-moon-star-phase 1.2s both; }
.la-moon-star:hover .la-moon-star__shade, .la-moon-star.la-on .la-moon-star__shade { animation: la-moon-star-phase 1.2s both; }
.la-moon-star:hover .la-moon-star__fx-crater-a, .la-moon-star.la-on .la-moon-star__fx-crater-a { animation: la-moon-star-crater-a 1.2s steps(1, end) both; }
.la-moon-star:hover .la-moon-star__fx-crater-b, .la-moon-star.la-on .la-moon-star__fx-crater-b { animation: la-moon-star-crater-b 1.2s steps(1, end) both; }
.la-moon-star:hover .la-moon-star__fx-tip-a, .la-moon-star.la-on .la-moon-star__fx-tip-a { animation: la-moon-star-tip-a 1.2s linear both; }
.la-moon-star:hover .la-moon-star__fx-tip-b, .la-moon-star.la-on .la-moon-star__fx-tip-b { animation: la-moon-star-tip-b 1.2s linear both; }
.la-moon-star:hover .la-moon-star__star, .la-moon-star.la-on .la-moon-star__star { animation: la-moon-star-twinkle 1.2s both; }
@keyframes la-moon-star-hide {
  0% { opacity: 1; }
  1% { opacity: 0; }
  97%, 100% { opacity: 1; }
}
@keyframes la-moon-star-show {
  0% { opacity: 0; }
  1% { opacity: 1; }
  97%, 100% { opacity: 0; }
}
@keyframes la-moon-star-crater-a {
  0% { opacity: 0; }
  22% { opacity: 1; }
  68%, 100% { opacity: 0; }
}
@keyframes la-moon-star-crater-b {
  0% { opacity: 0; }
  17% { opacity: 1; }
  73%, 100% { opacity: 0; }
}
@keyframes la-moon-star-tip-a {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: none; }
  6.5% { opacity: 1; transform: translate(0, -0.07px); }
  9.5% { opacity: 1; transform: translate(-0.02px, -0.23px); }
  12.5% { opacity: 1; transform: translate(-0.05px, -0.59px); }
  14.4% { opacity: 1; transform: translate(-0.10px, -0.94px); }
  16% { opacity: 1; transform: translate(-0.17px, -1.30px); }
  17.5% { opacity: 1; transform: translate(-0.28px, -1.75px); }
  18.6% { opacity: 1; transform: translate(-0.39px, -2.15px); }
  19.8% { opacity: 1; transform: translate(-0.54px, -2.59px); }
  20.9% { opacity: 1; transform: translate(-0.74px, -3.10px); }
  22% { opacity: 1; transform: translate(-1.03px, -3.69px); }
  23.2% { opacity: 1; transform: translate(-1.45px, -4.40px); animation-timing-function: steps(1, end); }
  26.6% { opacity: 0; transform: translate(-1.45px, -4.40px); animation-timing-function: steps(1, end); }
  66.8% { opacity: 1; transform: translate(-1.45px, -4.40px); }
  68% { opacity: 1; transform: translate(-1.03px, -3.69px); }
  69.1% { opacity: 1; transform: translate(-0.74px, -3.10px); }
  70.2% { opacity: 1; transform: translate(-0.54px, -2.59px); }
  71.4% { opacity: 1; transform: translate(-0.39px, -2.15px); }
  72.5% { opacity: 1; transform: translate(-0.28px, -1.75px); }
  74% { opacity: 1; transform: translate(-0.17px, -1.30px); }
  75.6% { opacity: 1; transform: translate(-0.10px, -0.94px); }
  77.5% { opacity: 1; transform: translate(-0.05px, -0.59px); }
  80.5% { opacity: 1; transform: translate(-0.02px, -0.23px); }
  83.5% { opacity: 1; transform: translate(0, -0.07px); }
  90%, 97% { opacity: 1; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-moon-star-tip-b {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: none; }
  6.5% { opacity: 1; transform: translate(0.07px, 0.00px); }
  9.5% { opacity: 1; transform: translate(0.23px, 0.02px); }
  12.5% { opacity: 1; transform: translate(0.59px, 0.05px); }
  14.4% { opacity: 1; transform: translate(0.94px, 0.10px); }
  16% { opacity: 1; transform: translate(1.30px, 0.17px); }
  17.5% { opacity: 1; transform: translate(1.75px, 0.28px); }
  18.6% { opacity: 1; transform: translate(2.15px, 0.39px); }
  19.8% { opacity: 1; transform: translate(2.59px, 0.54px); }
  20.9% { opacity: 1; transform: translate(3.10px, 0.74px); }
  22% { opacity: 1; transform: translate(3.69px, 1.03px); }
  23.2% { opacity: 1; transform: translate(4.40px, 1.45px); animation-timing-function: steps(1, end); }
  26.6% { opacity: 0; transform: translate(4.40px, 1.45px); animation-timing-function: steps(1, end); }
  66.8% { opacity: 1; transform: translate(4.40px, 1.45px); }
  68% { opacity: 1; transform: translate(3.69px, 1.03px); }
  69.1% { opacity: 1; transform: translate(3.10px, 0.74px); }
  70.2% { opacity: 1; transform: translate(2.59px, 0.54px); }
  71.4% { opacity: 1; transform: translate(2.15px, 0.39px); }
  72.5% { opacity: 1; transform: translate(1.75px, 0.28px); }
  74% { opacity: 1; transform: translate(1.30px, 0.17px); }
  75.6% { opacity: 1; transform: translate(0.94px, 0.10px); }
  77.5% { opacity: 1; transform: translate(0.59px, 0.05px); }
  80.5% { opacity: 1; transform: translate(0.23px, 0.02px); }
  83.5% { opacity: 1; transform: translate(0.07px, 0.00px); }
  90%, 97% { opacity: 1; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-moon-star-phase {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  38%, 52% { transform: translate(7.6px, -7.6px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-moon-star-twinkle {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  12% { opacity: 1; transform: rotate(90deg) scale(.3); animation-timing-function: steps(1, end); }
  12.1%, 77% { opacity: 0; transform: rotate(-90deg) scale(.3); animation-timing-function: steps(1, end); }
  77.1% { opacity: 1; transform: rotate(-90deg) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  88% { opacity: 1; transform: scale(1.25); animation-timing-function: ease-in-out; }
  100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-moon-star .la-moon-star__moon, .la-moon-star .la-moon-star__fx-moon, .la-moon-star .la-moon-star__fx-shadow, .la-moon-star .la-moon-star__shade, .la-moon-star .la-moon-star__fx-crater-a, .la-moon-star .la-moon-star__fx-crater-b, .la-moon-star .la-moon-star__fx-tip-a, .la-moon-star .la-moon-star__fx-tip-b, .la-moon-star .la-moon-star__star { animation: none !important; } }
`

export function MoonStarIcon({ size = 24, animate, className, ...props }: MoonStarIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const litId = `la-moon-star-lit-${uid}`
  const discId = `la-moon-star-disc-${uid}`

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
      className={`la-moon-star${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={litId} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
          <rect x="-2" y="-2" width="28" height="28" fill="white" />
          <circle className="la-moon-star__shade" cx="17" cy="7" r="6" fill="black" stroke="none" />
        </mask>
        <clipPath id={discId}><circle cx="12" cy="12" r="9" /></clipPath>
      </defs>
      <g className="la-moon-star__star">
        <path d="M18 5h4" />
        <path d="M20 3v4" />
      </g>
      <path className="la-moon-star__moon" d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
      <g>
        <g mask={`url(#${litId})`}>
          <circle className="la-moon-star__fx-moon" cx="12" cy="12" r="9" />
        </g>
        <g>
          <circle className="la-moon-star__fx-crater-a" cx="14.6" cy="8.6" r="1.7" fill="currentColor" stroke="none" />
          <circle className="la-moon-star__fx-crater-b" cx="17.4" cy="12.6" r="1" fill="currentColor" stroke="none" />
        </g>
        <g clipPath={`url(#${discId})`}>
          <circle className="la-moon-star__fx-shadow" cx="17" cy="7" r="6" />
        </g>
        <circle className="la-moon-star__fx-tip-a" cx="20.99" cy="11.49" r="1" fill="currentColor" stroke="none" />
        <circle className="la-moon-star__fx-tip-b" cx="12.51" cy="3.01" r="1" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default MoonStarIcon
