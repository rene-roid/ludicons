import { useId, type SVGProps } from 'react'

export interface WrenchIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tightening up: a nut is set in the jaws and the wrench cranks it round, lets go, takes a fresh grip and cranks it
// again until it is home, with a sparkle to say it is tight.
const css = `
.la-wrench { overflow: visible; }
.la-wrench__wrench { transform-box: view-box; transform-origin: 19px 5px; }
.la-wrench .la-wrench__fx-nut { transform-box: view-box; transform-origin: 19px 5px; opacity: 0; }
.la-wrench .la-wrench__fx-grip { transform-box: view-box; transform-origin: 19px 5px; transform: scale(0); }
.la-wrench .la-wrench__fx-ray { opacity: 0; transform-origin: 0 0; }
.la-wrench:hover .la-wrench__wrench, .la-wrench.la-on .la-wrench__wrench { animation: la-wrench-wrench 1.3s both; }
.la-wrench:hover .la-wrench__fx-nut, .la-wrench.la-on .la-wrench__fx-nut { animation: la-wrench-nut 1.3s both; }
.la-wrench:hover .la-wrench__fx-grip, .la-wrench.la-on .la-wrench__fx-grip { animation: la-wrench-grip 1.3s both; }
.la-wrench:hover .la-wrench__fx-ray, .la-wrench.la-on .la-wrench__fx-ray { animation: la-wrench-ray 1.3s both; }
@keyframes la-wrench-wrench {
  0%, 6% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  29% { transform: rotate(24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54%, 70% { transform: rotate(24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-wrench-nut {
  0% { opacity: 0; transform: rotate(-60deg) scale(.3); animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: rotate(-60deg) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10%, 18% { opacity: 1; transform: rotate(-9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  29%, 43% { opacity: 1; transform: rotate(39deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54%, 80% { opacity: 1; transform: rotate(87deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  88% { opacity: 1; transform: rotate(87deg) scale(.3); animation-timing-function: steps(1, end); }
  88.1%, 100% { opacity: 0; transform: rotate(87deg) scale(.3); }
}
@keyframes la-wrench-grip {
  0% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10%, 80% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  89%, 100% { transform: scale(0); }
}
@keyframes la-wrench-ray {
  0% { opacity: 0; transform: translate(16px, 16px) scale(.3); animation-timing-function: steps(1, end); }
  53% { opacity: 1; transform: translate(16px, 16px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64%, 72% { opacity: 1; transform: translate(17.6px, 17.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 1; transform: translate(17.6px, 17.6px) scale(.2); animation-timing-function: steps(1, end); }
  80.1%, 100% { opacity: 0; transform: translate(17.6px, 17.6px) scale(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-wrench .la-wrench__wrench, .la-wrench .la-wrench__fx-nut, .la-wrench .la-wrench__fx-grip, .la-wrench .la-wrench__fx-ray { animation: none !important; } }
`

export function WrenchIcon({ size = 24, animate, className, ...props }: WrenchIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const gripId = `la-wrench-grip-${uid}`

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
      className={`la-wrench${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={gripId} maskUnits="userSpaceOnUse" stroke="none" x="-8" y="-8" width="44" height="44">
          <rect x="-8" y="-8" width="44" height="44" fill="white" />
          <circle className="la-wrench__fx-grip" cx="19" cy="5" r="3.9" fill="black" />
        </mask>
      </defs>
      <g mask={`url(#${gripId})`}>
        <path className="la-wrench__wrench" d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z" />
      </g>
      {/* the nut */}
      <path className="la-wrench__fx-nut" fill="currentColor" fillRule="evenodd" stroke="none" d="M22.10 5.00 20.55 7.68 17.45 7.68 15.90 5.00 17.45 2.32 20.55 2.32zM19 3.8a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 1 0 0-2.4z" />
      <path className="la-wrench__fx-ray" fill="currentColor" stroke="none" d="M0-5C.6-1.5 1.5-.6 5 0 1.5.6.6 1.5 0 5-.6 1.5-1.5.6-5 0-1.5-.6-.6-1.5 0-5z" />
    </svg>
  )
}

export default WrenchIcon
