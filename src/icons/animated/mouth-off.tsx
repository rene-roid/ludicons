import { type SVGProps, useId } from 'react'

export interface MouthOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hush: the slash pulls out, the lips heal and it laughs out loud like mouth, ha ha ha, showing its teeth; then the
// slash strikes and the mouth snaps shut mid-laugh.
const css = `
.la-mouth-off .la-mouth-off__fx-laugh { opacity: 0; }
.la-mouth-off:hover .la-mouth-off__fx-laugh-lips, .la-mouth-off.la-on .la-mouth-off__fx-laugh-lips { animation: la-mouth-off-lips 1.08s both; }
.la-mouth-off:hover .la-mouth-off__fx-laugh-hole, .la-mouth-off.la-on .la-mouth-off__fx-laugh-hole { animation: la-mouth-off-open 1.08s both; }
.la-mouth-off:hover .la-mouth-off__teeth, .la-mouth-off.la-on .la-mouth-off__teeth { animation: la-mouth-off-teeth 1.08s both; }
.la-mouth-off:hover .la-mouth-off__fx-laugh-line, .la-mouth-off.la-on .la-mouth-off__fx-laugh-line { animation: la-mouth-off-line 1.08s both; }
.la-mouth-off:hover .la-mouth-off__fx-laugh, .la-mouth-off.la-on .la-mouth-off__fx-laugh { animation: la-mouth-off-laugh-show 1.08s both; }
.la-mouth-off:hover .la-mouth-off__closed, .la-mouth-off.la-on .la-mouth-off__closed { animation: la-mouth-off-closed-hide 1.08s both; }
.la-mouth-off:hover .la-mouth-off__slash, .la-mouth-off.la-on .la-mouth-off__slash { animation: la-mouth-off-slash 1.08s both; }
.la-mouth-off:hover .la-mouth-off__jolt, .la-mouth-off.la-on .la-mouth-off__jolt { animation: la-mouth-off-jolt 1.08s both; }
@keyframes la-mouth-off-lips {
  0% { d: path("M2.46 11.16C2 11.45 1.86 12.06 2.15 12.53C4.26 15.94 7.99 18.01 12 18.01C16.01 18.01 19.74 15.94 21.85 12.53C22.14 12.06 22 11.46 21.54 11.16C19.12 9.59 17.89 8.88 16.06 7.52C15.04 6.75 13.61 6.83 12.69 7.72C12.3 8.09 11.7 8.09 11.31 7.72C10.39 6.84 8.96 6.75 7.94 7.52C6.11 8.88 4.88 9.59 2.46 11.16"); animation-timing-function: linear; }
  10.19% { d: path("M2.46 11.16C2 11.45 1.86 12.06 2.15 12.53C4.26 15.94 7.99 18.01 12 18.01C16.01 18.01 19.74 15.94 21.85 12.53C22.14 12.06 22 11.46 21.54 11.16C19.12 9.59 17.89 8.88 16.06 7.52C15.04 6.75 13.61 6.83 12.69 7.72C12.3 8.09 11.7 8.09 11.31 7.72C10.39 6.84 8.96 6.75 7.94 7.52C6.11 8.88 4.88 9.59 2.46 11.16"); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  21.3% { d: path("M2.46 10.84C2 11.45 1.86 12.06 2.15 12.64C4.26 17.38 7.99 21.03 12 21.61C16.01 21.03 19.74 17.38 21.85 12.64C22.14 12.06 22 11.46 21.54 10.84C19.12 7.81 17.89 6.53 16.06 4.51C15.04 3.48 13.61 3.33 12.69 4.14C12.3 4.5 11.7 4.5 11.31 4.14C10.39 3.34 8.96 3.49 7.94 4.51C6.11 6.53 4.88 7.81 2.46 10.84"); animation-timing-function: linear; }
  24.07% { d: path("M2.46 10.84C2 11.45 1.86 12.06 2.15 12.64C4.26 17.38 7.99 21.03 12 21.61C16.01 21.03 19.74 17.38 21.85 12.64C22.14 12.06 22 11.46 21.54 10.84C19.12 7.81 17.89 6.53 16.06 4.51C15.04 3.48 13.61 3.33 12.69 4.14C12.3 4.5 11.7 4.5 11.31 4.14C10.39 3.34 8.96 3.49 7.94 4.51C6.11 6.53 4.88 7.81 2.46 10.84"); animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  32.41% { d: path("M2.46 11.12C2 11.45 1.86 12.06 2.15 12.54C4.26 16.11 7.99 18.37 12 18.44C16.01 18.37 19.74 16.11 21.85 12.54C22.14 12.06 22 11.46 21.54 11.12C19.12 9.38 17.89 8.59 16.06 7.16C15.04 6.35 13.61 6.41 12.69 7.29C12.3 7.66 11.7 7.66 11.31 7.29C10.39 6.42 8.96 6.36 7.94 7.16C6.11 8.59 4.88 9.38 2.46 11.12"); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  41.67% { d: path("M2.46 10.84C2 11.45 1.86 12.06 2.15 12.64C4.26 17.38 7.99 21.03 12 21.61C16.01 21.03 19.74 17.38 21.85 12.64C22.14 12.06 22 11.46 21.54 10.84C19.12 7.81 17.89 6.53 16.06 4.51C15.04 3.48 13.61 3.33 12.69 4.14C12.3 4.5 11.7 4.5 11.31 4.14C10.39 3.34 8.96 3.49 7.94 4.51C6.11 6.53 4.88 7.81 2.46 10.84"); animation-timing-function: linear; }
  44.44% { d: path("M2.46 10.84C2 11.45 1.86 12.06 2.15 12.64C4.26 17.38 7.99 21.03 12 21.61C16.01 21.03 19.74 17.38 21.85 12.64C22.14 12.06 22 11.46 21.54 10.84C19.12 7.81 17.89 6.53 16.06 4.51C15.04 3.48 13.61 3.33 12.69 4.14C12.3 4.5 11.7 4.5 11.31 4.14C10.39 3.34 8.96 3.49 7.94 4.51C6.11 6.53 4.88 7.81 2.46 10.84"); animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  52.78% { d: path("M2.46 11.12C2 11.45 1.86 12.06 2.15 12.54C4.26 16.11 7.99 18.37 12 18.44C16.01 18.37 19.74 16.11 21.85 12.54C22.14 12.06 22 11.46 21.54 11.12C19.12 9.38 17.89 8.59 16.06 7.16C15.04 6.35 13.61 6.41 12.69 7.29C12.3 7.66 11.7 7.66 11.31 7.29C10.39 6.42 8.96 6.36 7.94 7.16C6.11 8.59 4.88 9.38 2.46 11.12"); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  61.11% { d: path("M2.46 10.84C2 11.45 1.86 12.06 2.15 12.64C4.26 17.38 7.99 21.03 12 21.61C16.01 21.03 19.74 17.38 21.85 12.64C22.14 12.06 22 11.46 21.54 10.84C19.12 7.81 17.89 6.53 16.06 4.51C15.04 3.48 13.61 3.33 12.69 4.14C12.3 4.5 11.7 4.5 11.31 4.14C10.39 3.34 8.96 3.49 7.94 4.51C6.11 6.53 4.88 7.81 2.46 10.84"); animation-timing-function: linear; }
  63.89% { d: path("M2.46 10.84C2 11.45 1.86 12.06 2.15 12.64C4.26 17.38 7.99 21.03 12 21.61C16.01 21.03 19.74 17.38 21.85 12.64C22.14 12.06 22 11.46 21.54 10.84C19.12 7.81 17.89 6.53 16.06 4.51C15.04 3.48 13.61 3.33 12.69 4.14C12.3 4.5 11.7 4.5 11.31 4.14C10.39 3.34 8.96 3.49 7.94 4.51C6.11 6.53 4.88 7.81 2.46 10.84"); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67.59%, 100% { d: path("M2.46 11.16C2 11.45 1.86 12.06 2.15 12.53C4.26 15.94 7.99 18.01 12 18.01C16.01 18.01 19.74 15.94 21.85 12.53C22.14 12.06 22 11.46 21.54 11.16C19.12 9.59 17.89 8.88 16.06 7.52C15.04 6.75 13.61 6.83 12.69 7.72C12.3 8.09 11.7 8.09 11.31 7.72C10.39 6.84 8.96 6.75 7.94 7.52C6.11 8.88 4.88 9.59 2.46 11.16"); }
}
@keyframes la-mouth-off-open {
  0% { d: path("M2 12C8.6 13.33 15.4 13.33 22 12C15.4 13.33 8.6 13.33 2 12Z"); animation-timing-function: linear; }
  10.19% { d: path("M2 12C8.6 13.33 15.4 13.33 22 12C15.4 13.33 8.6 13.33 2 12Z"); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  21.3% { d: path("M2 12C8.6 6.53 15.4 6.53 22 12C15.4 19.33 8.6 19.33 2 12Z"); animation-timing-function: linear; }
  24.07% { d: path("M2 12C8.6 6.53 15.4 6.53 22 12C15.4 19.33 8.6 19.33 2 12Z"); animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  32.41% { d: path("M2 12C8.6 12.52 15.4 12.52 22 12C15.4 14.05 8.6 14.05 2 12Z"); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  41.67% { d: path("M2 12C8.6 6.53 15.4 6.53 22 12C15.4 19.33 8.6 19.33 2 12Z"); animation-timing-function: linear; }
  44.44% { d: path("M2 12C8.6 6.53 15.4 6.53 22 12C15.4 19.33 8.6 19.33 2 12Z"); animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  52.78% { d: path("M2 12C8.6 12.52 15.4 12.52 22 12C15.4 14.05 8.6 14.05 2 12Z"); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  61.11% { d: path("M2 12C8.6 6.53 15.4 6.53 22 12C15.4 19.33 8.6 19.33 2 12Z"); animation-timing-function: linear; }
  63.89% { d: path("M2 12C8.6 6.53 15.4 6.53 22 12C15.4 19.33 8.6 19.33 2 12Z"); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67.59%, 100% { d: path("M2 12C8.6 13.33 15.4 13.33 22 12C15.4 13.33 8.6 13.33 2 12Z"); }
}
@keyframes la-mouth-off-teeth {
  0% { d: path("M5.8 13C9.93 13.3 14.07 13.3 18.2 13L17.6 13C14.07 13.5 9.93 13.5 6.4 13Z"); animation-timing-function: linear; }
  10.19% { d: path("M5.8 13C9.93 13.3 14.07 13.3 18.2 13L17.6 13C14.07 13.5 9.93 13.5 6.4 13Z"); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  21.3% { d: path("M5.8 8.8C9.93 9.1 14.07 9.1 18.2 8.8L17.6 11.4C14.07 11.9 9.93 11.9 6.4 11.4Z"); animation-timing-function: linear; }
  24.07% { d: path("M5.8 8.8C9.93 9.1 14.07 9.1 18.2 8.8L17.6 11.4C14.07 11.9 9.93 11.9 6.4 11.4Z"); animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  32.41% { d: path("M5.8 12.5C9.93 12.8 14.07 12.8 18.2 12.5L17.6 12.81C14.07 13.31 9.93 13.31 6.4 12.81Z"); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  41.67% { d: path("M5.8 8.8C9.93 9.1 14.07 9.1 18.2 8.8L17.6 11.4C14.07 11.9 9.93 11.9 6.4 11.4Z"); animation-timing-function: linear; }
  44.44% { d: path("M5.8 8.8C9.93 9.1 14.07 9.1 18.2 8.8L17.6 11.4C14.07 11.9 9.93 11.9 6.4 11.4Z"); animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  52.78% { d: path("M5.8 12.5C9.93 12.8 14.07 12.8 18.2 12.5L17.6 12.81C14.07 13.31 9.93 13.31 6.4 12.81Z"); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  61.11% { d: path("M5.8 8.8C9.93 9.1 14.07 9.1 18.2 8.8L17.6 11.4C14.07 11.9 9.93 11.9 6.4 11.4Z"); animation-timing-function: linear; }
  63.89% { d: path("M5.8 8.8C9.93 9.1 14.07 9.1 18.2 8.8L17.6 11.4C14.07 11.9 9.93 11.9 6.4 11.4Z"); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67.59%, 100% { d: path("M5.8 13C9.93 13.3 14.07 13.3 18.2 13L17.6 13C14.07 13.5 9.93 13.5 6.4 13Z"); }
}
@keyframes la-mouth-off-line {
  0% { d: path("M2 12C8.6 13.33 15.4 13.33 22 12"); animation-timing-function: linear; }
  10.19% { d: path("M2 12C8.6 13.33 15.4 13.33 22 12"); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  21.3% { d: path("M2 12C8.6 6.53 15.4 6.53 22 12"); animation-timing-function: linear; }
  24.07% { d: path("M2 12C8.6 6.53 15.4 6.53 22 12"); animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  32.41% { d: path("M2 12C8.6 12.52 15.4 12.52 22 12"); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  41.67% { d: path("M2 12C8.6 6.53 15.4 6.53 22 12"); animation-timing-function: linear; }
  44.44% { d: path("M2 12C8.6 6.53 15.4 6.53 22 12"); animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  52.78% { d: path("M2 12C8.6 12.52 15.4 12.52 22 12"); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  61.11% { d: path("M2 12C8.6 6.53 15.4 6.53 22 12"); animation-timing-function: linear; }
  63.89% { d: path("M2 12C8.6 6.53 15.4 6.53 22 12"); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67.59%, 100% { d: path("M2 12C8.6 13.33 15.4 13.33 22 12"); }
}
@keyframes la-mouth-off-laugh-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.19% { opacity: 1; animation-timing-function: steps(1, end); }
  67.69%, 100% { opacity: 0; }
}
@keyframes la-mouth-off-closed-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10.19% { opacity: 0; animation-timing-function: steps(1, end); }
  67.69%, 100% { opacity: 1; }
}
@keyframes la-mouth-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  10.19% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: steps(1, end); }
  10.28% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: steps(1, end); }
  61.11% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67.59%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-mouth-off-jolt {
  0% { transform: none; animation-timing-function: linear; }
  67.59% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.22% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.74%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-mouth-off .la-mouth-off__fx-laugh-lips, .la-mouth-off .la-mouth-off__fx-laugh-hole, .la-mouth-off .la-mouth-off__teeth, .la-mouth-off .la-mouth-off__fx-laugh-line, .la-mouth-off .la-mouth-off__fx-laugh, .la-mouth-off .la-mouth-off__closed, .la-mouth-off .la-mouth-off__slash, .la-mouth-off .la-mouth-off__jolt { animation: none !important; } }
`

export function MouthOffIcon({ size = 24, animate, className, ...props }: MouthOffIconProps) {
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
      className={`la-mouth-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-mouth-off-teeth-${uid}`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path fill="#fff" stroke="none" d="M-6-6h36v36h-36z" />
          <path className="la-mouth-off__teeth" fill="#000" stroke="none" d="M5.8 13C9.93 13.3 14.07 13.3 18.2 13L17.6 13C14.07 13.5 9.93 13.5 6.4 13Z" />
        </mask>
      </defs>
      <g className="la-mouth-off__jolt">
        <g className="la-mouth-off__closed">
          <path d="M13.074 7.417a2.6 2.6 0 0 1 2.989.099c1.829 1.36 3.053 2.076 5.479 3.644a1 1 0 0 1 .308 1.368 11.6 11.6 0 0 1-1.617 2.05" />
          <path d="M2 12a50.5 50.5 0 0 0 10.99.99" />
          <path d="M21 11a1 1 0 0 1 1 1 51 51 0 0 1-3.734.61" />
          <path d="M7.695 7.695c-1.7 1.247-2.92 1.967-5.238 3.464a1 1 0 0 0-.307 1.369 11.6 11.6 0 0 0 14.766 4.388" />
        </g>
        <g className="la-mouth-off__fx-laugh">
          <path className="la-mouth-off__fx-laugh-lips" d="M2.46 11.16C2 11.45 1.86 12.06 2.15 12.53C4.26 15.94 7.99 18.01 12 18.01C16.01 18.01 19.74 15.94 21.85 12.53C22.14 12.06 22 11.46 21.54 11.16C19.12 9.59 17.89 8.88 16.06 7.52C15.04 6.75 13.61 6.83 12.69 7.72C12.3 8.09 11.7 8.09 11.31 7.72C10.39 6.84 8.96 6.75 7.94 7.52C6.11 8.88 4.88 9.59 2.46 11.16" />
          <g mask={`url(#la-mouth-off-teeth-${uid})`}>
            <path className="la-mouth-off__fx-laugh-hole" fill="currentColor" d="M2 12C8.6 13.33 15.4 13.33 22 12C15.4 13.33 8.6 13.33 2 12Z" />
          </g>
          <path className="la-mouth-off__fx-laugh-line" d="M2 12C8.6 13.33 15.4 13.33 22 12" />
          <path className="la-mouth-off__fx-laugh-corner" d="M22 12a1 1 0 0 0-1-1" />
        </g>
        <path className="la-mouth-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default MouthOffIcon
