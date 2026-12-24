import { type SVGProps, useId } from 'react'

export interface HouseCogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Smart home: the cog runs the house. It clicks round once and the night is wound half way down as the door swings
// half shut, clicks again and it is dark and the door is locked, and one more turn puts the light on in the attic;
// then it turns back and winds everything open again.
const css = `
.la-house-cog .la-house-cog__cog { transform-box: view-box; transform-origin: 18px 18px; }
.la-house-cog .la-house-cog__fx-door { opacity: 0; transform-box: view-box; transform-origin: 9.4px 12px; transform: scaleX(0) skewY(-28deg); }
.la-house-cog .la-house-cog__fx-night { opacity: 0; transform: translate(0px, -21px); }
.la-house-cog .la-house-cog__fx-lamp { opacity: 0; }
.la-house-cog:hover .la-house-cog__cog, .la-house-cog.la-on .la-house-cog__cog { animation: la-house-cog-crank 1.3s both; }
.la-house-cog:hover .la-house-cog__fx-door, .la-house-cog.la-on .la-house-cog__fx-door { animation: la-house-cog-door 1.3s both; }
.la-house-cog:hover .la-house-cog__fx-night, .la-house-cog.la-on .la-house-cog__fx-night { animation: la-house-cog-night 1.3s both; }
.la-house-cog:hover .la-house-cog__fx-lamp, .la-house-cog.la-on .la-house-cog__fx-lamp { animation: la-house-cog-lamp-show 1.3s both; }
@keyframes la-house-cog-crank {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  13.85% { transform: rotate(67.5deg); animation-timing-function: linear; }
  17.69% { transform: rotate(67.5deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  30.77% { transform: rotate(135deg); animation-timing-function: linear; }
  33.85% { transform: rotate(135deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  47.69% { transform: rotate(202.5deg); animation-timing-function: linear; }
  63.08% { transform: rotate(202.5deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  92.31%, 100% { transform: none; }
}
@keyframes la-house-cog-door {
  0% { opacity: 1; transform: scaleX(0) skewY(-28deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  13.85% { opacity: 1; transform: scaleX(0.5) skewY(-14deg); animation-timing-function: linear; }
  17.69% { opacity: 1; transform: scaleX(0.5) skewY(-14deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  30.77% { opacity: 1; transform: scaleX(1) skewY(0deg); animation-timing-function: linear; }
  65.38% { opacity: 1; transform: scaleX(1) skewY(0deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  90.77%, 100% { opacity: 1; transform: scaleX(0) skewY(-28deg); }
}
@keyframes la-house-cog-night {
  0% { opacity: 1; transform: translate(0px, -21px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  13.85% { opacity: 1; transform: translate(0px, -10.08px); animation-timing-function: linear; }
  17.69% { opacity: 1; transform: translate(0px, -10.08px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  30.77% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  63.08% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  90.77%, 100% { opacity: 1; transform: translate(0px, -21px); }
}
@keyframes la-house-cog-lamp-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  36.92% { opacity: 1; animation-timing-function: steps(1, end); }
  65.38%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-house-cog .la-house-cog__cog, .la-house-cog .la-house-cog__fx-door, .la-house-cog .la-house-cog__fx-night, .la-house-cog .la-house-cog__fx-lamp { animation: none !important; } }
`

export function HouseCogIcon({ size = 24, animate, className, ...props }: HouseCogIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-house-cog${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-house-cog-doorway-${uid}`}>
          <path d="M9.2 12.2h5.6v9.8H9.2z" />
        </clipPath>
        <clipPath id={`la-house-cog-house-${uid}`}>
          <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        </clipPath>
        <mask id={`la-house-cog-lit-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <path fill="#000" stroke="none" d="M9 13h13v9H9z" />
          <rect className="la-house-cog__fx-lamp" x="10.2" y="5.7" width="3.6" height="3.6" rx=".5" fill="#000" stroke="none" />
        </mask>
        <mask id={`la-house-cog-clear-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <circle cx="18" cy="18" r="5.9" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#la-house-cog-lit-${uid})`}>
        <g clipPath={`url(#la-house-cog-house-${uid})`}>
          <path className="la-house-cog__fx-night" fill="currentColor" stroke="none" d="M2 1h20v21H2z" />
        </g>
      </g>
      <g clipPath={`url(#la-house-cog-doorway-${uid})`} fill="currentColor" stroke="none">
        <g mask={`url(#la-house-cog-clear-${uid})`}>
          <path className="la-house-cog__fx-door" fillRule="evenodd" d="M9.4 12h5.2v10H9.4zM12.9 16a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6z" />
        </g>
      </g>
      <path d="M10.584 21H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 .709-1.527l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10.001v.583" />
      <path d="M14 12h-4a1 1 0 0 0-1 1v8" />
      <g className="la-house-cog__cog">
        <path d="m14.305 19.53.923-.382" />
        <path d="m15.229 16.852-.924-.383" />
        <path d="m16.852 15.228-.383-.923" />
        <path d="m16.852 20.773-.383.924" />
        <path d="m19.148 15.228.383-.923" />
        <path d="m19.53 21.697-.382-.924" />
        <path d="m20.773 16.852.922-.383" />
        <path d="m20.773 19.148.922.383" />
        <circle cx="18" cy="18" r="3" />
      </g>
    </svg>
  )
}

export default HouseCogIcon
