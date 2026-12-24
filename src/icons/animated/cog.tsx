import { type SVGProps, useId } from 'react'

export interface CogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// So that is who turns it: the hub makes room and a hamster hops into the cog and runs it like a wheel, faster and
// faster, until it cannot keep up and is carried right round over the top; it lands on its feet, hops out, and the
// cog stands still.
const css = `
.la-cog .la-cog__wheel, .la-cog .la-cog__fx-ham, .la-cog .la-cog__loop { transform-box: view-box; transform-origin: 12px 12px; }
.la-cog .la-cog__fx-ham { opacity: 0; }
.la-cog .la-cog__pop { transform-box: view-box; transform-origin: 12px 18px; }
.la-cog .la-cog__fx-teeth { opacity: 0; }
.la-cog:hover .la-cog__wheel, .la-cog.la-on .la-cog__wheel { animation: la-cog-turn 1.45s both; }
.la-cog:hover .la-cog__loop, .la-cog.la-on .la-cog__loop { animation: la-cog-loop 1.45s both; }
.la-cog:hover .la-cog__fx-ham, .la-cog.la-on .la-cog__fx-ham { animation: la-cog-hop 1.45s both; }
.la-cog:hover .la-cog__pop, .la-cog.la-on .la-cog__pop { animation: la-cog-pop 1.45s both; }
.la-cog:hover .la-cog__fx-ham-stride, .la-cog.la-on .la-cog__fx-ham-stride { animation: la-cog-stride 1.45s both; }
.la-cog:hover .la-cog__fx-ham-gather, .la-cog.la-on .la-cog__fx-ham-gather { animation: la-cog-gather 1.45s both; }
.la-cog:hover .la-cog__spokes, .la-cog.la-on .la-cog__spokes { animation: la-cog-spokes-hide 1.45s both; }
.la-cog:hover .la-cog__fx-teeth, .la-cog.la-on .la-cog__fx-teeth { animation: la-cog-teeth-show 1.45s both; }
@keyframes la-cog-turn {
  0% { transform: none; animation-timing-function: linear; }
  12.41% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .8, .75); }
  49.66% { transform: rotate(240deg); animation-timing-function: cubic-bezier(.25, .4, .4, 1); }
  78.62% { transform: rotate(600deg); animation-timing-function: steps(1, end); }
  78.69%, 100% { transform: none; }
}
@keyframes la-cog-loop {
  0% { transform: none; animation-timing-function: linear; }
  49.66% { transform: none; animation-timing-function: cubic-bezier(.25, .4, .4, 1); }
  78.62% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  78.69%, 100% { transform: none; }
}
@keyframes la-cog-hop {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.76% { opacity: 1; animation-timing-function: steps(1, end); }
  92.41%, 100% { opacity: 0; }
}
@keyframes la-cog-pop {
  0% { transform: scale(0.3); animation-timing-function: linear; }
  2.76% { transform: scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  11.72% { transform: none; animation-timing-function: linear; }
  82.07% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  92.41% { transform: scale(0.3); animation-timing-function: steps(1, end); }
  92.48%, 100% { transform: none; }
}
@keyframes la-cog-stride {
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
@keyframes la-cog-gather {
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
@keyframes la-cog-spokes-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  2.76% { opacity: 0; animation-timing-function: steps(1, end); }
  92.41%, 100% { opacity: 1; }
}
@keyframes la-cog-teeth-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.76% { opacity: 1; animation-timing-function: steps(1, end); }
  92.41%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-cog .la-cog__wheel, .la-cog .la-cog__loop, .la-cog .la-cog__fx-ham, .la-cog .la-cog__pop, .la-cog .la-cog__fx-ham-stride, .la-cog .la-cog__fx-ham-gather, .la-cog .la-cog__spokes, .la-cog .la-cog__fx-teeth { animation: none !important; } }
`

export function CogIcon({ size = 24, animate, className, ...props }: CogIconProps) {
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
      className={`la-cog${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-cog-eye-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <circle cx="15.4" cy="14.6" r=".65" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-cog__wheel">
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
        <path className="la-cog__fx-teeth" d="M20 12h2M8 5.07 7 3.34M8 18.93l-1 1.73" />
      </g>
      <g className="la-cog__spokes">
        <path d="M11 10.27 7 3.34" />
        <path d="m11 13.73-4 6.93" />
        <circle cx="12" cy="12" r="2" />
        <path d="M14 12h8" />
      </g>
      <g className="la-cog__fx-ham">
        <g className="la-cog__loop">
          <g mask={`url(#la-cog-eye-${uid})`} transform="translate(-1.45 -2.6) scale(1.13)">
            <g className="la-cog__pop">
              <path className="la-cog__fx-ham-body" stroke="none" fill="currentColor" d="M7.3 15.9c0-2.4 1.9-3.6 4.1-3.6.6 0 1.1.1 1.6.2a1.25 1.25 0 0 1 2.4.1c1 .4 2 1.5 2.3 2.7.1.7-.3 1.2-1 1.4-1.2.9-2.9 1.2-4.9 1.2-2.7 0-4.5-.5-4.5-2z" />
              <path className="la-cog__fx-ham-stride" stroke="currentColor" strokeWidth={1.4} d="M9 17.1 7.9 18M14 17.1l1.3.8" />
              <path className="la-cog__fx-ham-gather" stroke="currentColor" strokeWidth={1.4} d="M9.3 17.2l1 1.2M13.6 17.2l-.9 1.2" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default CogIcon
