import { type SVGProps, useId } from 'react'

export interface CogPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// So that is who turns it: the spokes draw back into the rim and a hamster hops into the cog and runs it like a wheel, faster
// and faster, until it cannot keep up and is carried right round over the top; it lands on its feet, hops out, and the spokes
// grow back to the hub.
const css = `
.la-cog-playful .la-cog-playful__hub { transform-box: view-box; transform-origin: 12px 12px; }
.la-cog-playful .la-cog-playful__wheel, .la-cog-playful .la-cog-playful__fx-ham, .la-cog-playful .la-cog-playful__loop { transform-box: view-box; transform-origin: 12px 12px; }
.la-cog-playful .la-cog-playful__fx-ham { opacity: 0; }
.la-cog-playful .la-cog-playful__pop { transform-box: view-box; transform-origin: 12px 18px; }
.la-cog-playful .la-cog-playful__fx-teeth { opacity: 0; }
.la-cog-playful:hover .la-cog-playful__wheel, .la-cog-playful.la-on .la-cog-playful__wheel { animation: la-cog-playful-turn 1.45s both; }
.la-cog-playful:hover .la-cog-playful__loop, .la-cog-playful.la-on .la-cog-playful__loop { animation: la-cog-playful-loop 1.45s both; }
.la-cog-playful:hover .la-cog-playful__fx-ham, .la-cog-playful.la-on .la-cog-playful__fx-ham { animation: la-cog-playful-hop 1.45s both; }
.la-cog-playful:hover .la-cog-playful__pop, .la-cog-playful.la-on .la-cog-playful__pop { animation: la-cog-playful-pop 1.45s both; }
.la-cog-playful:hover .la-cog-playful__fx-ham-stride, .la-cog-playful.la-on .la-cog-playful__fx-ham-stride { animation: la-cog-playful-stride 1.45s both; }
.la-cog-playful:hover .la-cog-playful__fx-ham-gather, .la-cog-playful.la-on .la-cog-playful__fx-ham-gather { animation: la-cog-playful-gather 1.45s both; }
.la-cog-playful:hover .la-cog-playful__fx-teeth, .la-cog-playful.la-on .la-cog-playful__fx-teeth { animation: la-cog-playful-teeth-show 1.45s both; }
.la-cog-playful:hover .la-cog-playful__spoke, .la-cog-playful.la-on .la-cog-playful__spoke { animation: la-cog-playful-spoke 1.45s both; }
.la-cog-playful:hover .la-cog-playful__hub, .la-cog-playful.la-on .la-cog-playful__hub { animation: la-cog-playful-hub 1.45s both; }
@keyframes la-cog-playful-turn {
  0% { transform: none; animation-timing-function: linear; }
  12.41% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .8, .75); }
  49.66% { transform: rotate(240deg); animation-timing-function: cubic-bezier(.25, .4, .4, 1); }
  78.62% { transform: rotate(600deg); animation-timing-function: steps(1, end); }
  78.69%, 100% { transform: none; }
}
@keyframes la-cog-playful-loop {
  0% { transform: none; animation-timing-function: linear; }
  49.66% { transform: none; animation-timing-function: cubic-bezier(.25, .4, .4, 1); }
  78.62% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  78.69%, 100% { transform: none; }
}
@keyframes la-cog-playful-hop {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.14% { opacity: 1; animation-timing-function: steps(1, end); }
  89.1%, 100% { opacity: 0; }
}
@keyframes la-cog-playful-pop {
  0%, 4.14% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.1%, 79.31% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  88.97% { transform: scale(0); animation-timing-function: steps(1, end); }
  89.1%, 100% { transform: none; }
}
@keyframes la-cog-playful-stride {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  13.79% { opacity: 0; animation-timing-function: steps(1, end); }
  18.07% { opacity: 1; animation-timing-function: steps(1, end); }
  22.34% { opacity: 0; animation-timing-function: steps(1, end); }
  26.62% { opacity: 1; animation-timing-function: steps(1, end); }
  30.9% { opacity: 0; animation-timing-function: steps(1, end); }
  35.17% { opacity: 1; animation-timing-function: steps(1, end); }
  39.45% { opacity: 0; animation-timing-function: steps(1, end); }
  43.72% { opacity: 1; animation-timing-function: steps(1, end); }
  48% { opacity: 0; animation-timing-function: steps(1, end); }
  52.41%, 100% { opacity: 1; }
}
@keyframes la-cog-playful-gather {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  13.79% { opacity: 1; animation-timing-function: steps(1, end); }
  18.07% { opacity: 0; animation-timing-function: steps(1, end); }
  22.34% { opacity: 1; animation-timing-function: steps(1, end); }
  26.62% { opacity: 0; animation-timing-function: steps(1, end); }
  30.9% { opacity: 1; animation-timing-function: steps(1, end); }
  35.17% { opacity: 0; animation-timing-function: steps(1, end); }
  39.45% { opacity: 1; animation-timing-function: steps(1, end); }
  43.72% { opacity: 0; animation-timing-function: steps(1, end); }
  48% { opacity: 1; animation-timing-function: steps(1, end); }
  52.41%, 100% { opacity: 0; }
}
@keyframes la-cog-playful-teeth-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5.93% { opacity: 1; animation-timing-function: steps(1, end); }
  86.21%, 100% { opacity: 0; }
}
@keyframes la-cog-playful-spoke {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  5.86% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.74; animation-timing-function: steps(1, end); }
  5.93% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.74; animation-timing-function: steps(1, end); }
  86.21% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.74; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.93%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-cog-playful-hub {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  5.86%, 85.17% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.55%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cog-playful .la-cog-playful__hub, .la-cog-playful .la-cog-playful__spoke, .la-cog-playful .la-cog-playful__wheel, .la-cog-playful .la-cog-playful__loop, .la-cog-playful .la-cog-playful__fx-ham, .la-cog-playful .la-cog-playful__pop, .la-cog-playful .la-cog-playful__fx-ham-stride, .la-cog-playful .la-cog-playful__fx-ham-gather, .la-cog-playful .la-cog-playful__fx-teeth { animation: none !important; } }
`

export function CogPlayfulIcon({ size = 24, animate, className, ...props }: CogPlayfulIconProps) {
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
      className={`la-cog-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-cog-playful-eye-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <circle cx="15.4" cy="14.6" r=".65" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-cog-playful__wheel">
        <path d="M12 22v-2" />
        <path d="M12 2v2" />
        <path d="m17 20.66-1-1.73" />
        <path d="m17 3.34-1 1.73" />
        <path d="M2 12h2" />
        <path d="m20.66 17-1.73-1" />
        <path d="m20.66 7-1.73 1" />
        <path d="m3.34 17 1.73-1" />
        <path d="m3.34 7 1.73 1" />
        <circle cx="12" cy="12" r="8" />
        <path className="la-cog-playful__fx-teeth" d="M20 12h2M8 5.07 7 3.34M8 18.93l-1 1.73" />
      </g>
      <g>
        <path className="la-cog-playful__spoke" pathLength={1} d="M11 10.27 7 3.34" />
        <path className="la-cog-playful__spoke" pathLength={1} d="m11 13.73-4 6.93" />
        <circle className="la-cog-playful__hub" cx="12" cy="12" r="2" />
        <path className="la-cog-playful__spoke" pathLength={1} d="M14 12h8" />
      </g>
      <g className="la-cog-playful__fx-ham">
        <g className="la-cog-playful__loop">
          <g mask={`url(#la-cog-playful-eye-${uid})`} transform="translate(-1.45 -2.6) scale(1.13)">
            <g className="la-cog-playful__pop">
              <path className="la-cog-playful__fx-ham-body" stroke="none" fill="currentColor" d="M7.3 15.9c0-2.4 1.9-3.6 4.1-3.6.6 0 1.1.1 1.6.2a1.25 1.25 0 0 1 2.4.1c1 .4 2 1.5 2.3 2.7.1.7-.3 1.2-1 1.4-1.2.9-2.9 1.2-4.9 1.2-2.7 0-4.5-.5-4.5-2z" />
              <path className="la-cog-playful__fx-ham-stride" stroke="currentColor" strokeWidth={1.4} d="M9 17.1 7.9 18M14 17.1l1.3.8" />
              <path className="la-cog-playful__fx-ham-gather" stroke="currentColor" strokeWidth={1.4} d="M9.3 17.2l1 1.2M13.6 17.2l-.9 1.2" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default CogPlayfulIcon
