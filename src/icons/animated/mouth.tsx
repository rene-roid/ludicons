import { type SVGProps, useId } from 'react'

export interface MouthIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Ha ha ha: the lips burst apart into a big open laugh, a row of teeth over a dark throat, and the jaw drops three
// times before the mouth closes again.
const css = `
.la-mouth .la-mouth__fx-laugh { opacity: 0; }
.la-mouth:hover .la-mouth__fx-laugh-lips, .la-mouth.la-on .la-mouth__fx-laugh-lips { animation: la-mouth-lips 1.16s both; }
.la-mouth:hover .la-mouth__fx-laugh-hole, .la-mouth.la-on .la-mouth__fx-laugh-hole { animation: la-mouth-open 1.16s both; }
.la-mouth:hover .la-mouth__teeth, .la-mouth.la-on .la-mouth__teeth { animation: la-mouth-teeth 1.16s both; }
.la-mouth:hover .la-mouth__fx-laugh-line, .la-mouth.la-on .la-mouth__fx-laugh-line { animation: la-mouth-line 1.16s both; }
.la-mouth:hover .la-mouth__fx-laugh, .la-mouth.la-on .la-mouth__fx-laugh { animation: la-mouth-laugh-show 1.16s both; }
.la-mouth:hover .la-mouth__closed, .la-mouth.la-on .la-mouth__closed { animation: la-mouth-closed-hide 1.16s both; }
@keyframes la-mouth-lips {
  0% { d: path("M2.46 11.16C2 11.45 1.86 12.06 2.15 12.53C4.26 15.94 7.99 18.01 12 18.01C16.01 18.01 19.74 15.94 21.85 12.53C22.14 12.06 22 11.46 21.54 11.16C19.12 9.59 17.89 8.88 16.06 7.52C15.04 6.75 13.61 6.83 12.69 7.72C12.3 8.09 11.7 8.09 11.31 7.72C10.39 6.84 8.96 6.75 7.94 7.52C6.11 8.88 4.88 9.59 2.46 11.16"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  5.17% { d: path("M2.46 11.16C2 11.45 1.86 12.06 2.15 12.53C4.26 15.94 7.99 18.01 12 18.01C16.01 18.01 19.74 15.94 21.85 12.53C22.14 12.06 22 11.46 21.54 11.16C19.12 9.59 17.89 8.88 16.06 7.52C15.04 6.75 13.61 6.83 12.69 7.72C12.3 8.09 11.7 8.09 11.31 7.72C10.39 6.84 8.96 6.75 7.94 7.52C6.11 8.88 4.88 9.59 2.46 11.16"); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  17.24% { d: path("M2.46 10.84C2 11.45 1.86 12.06 2.15 12.64C4.26 17.38 7.99 21.03 12 21.61C16.01 21.03 19.74 17.38 21.85 12.64C22.14 12.06 22 11.46 21.54 10.84C19.12 7.81 17.89 6.53 16.06 4.51C15.04 3.48 13.61 3.33 12.69 4.14C12.3 4.5 11.7 4.5 11.31 4.14C10.39 3.34 8.96 3.49 7.94 4.51C6.11 6.53 4.88 7.81 2.46 10.84"); animation-timing-function: linear; }
  20.69% { d: path("M2.46 10.84C2 11.45 1.86 12.06 2.15 12.64C4.26 17.38 7.99 21.03 12 21.61C16.01 21.03 19.74 17.38 21.85 12.64C22.14 12.06 22 11.46 21.54 10.84C19.12 7.81 17.89 6.53 16.06 4.51C15.04 3.48 13.61 3.33 12.69 4.14C12.3 4.5 11.7 4.5 11.31 4.14C10.39 3.34 8.96 3.49 7.94 4.51C6.11 6.53 4.88 7.81 2.46 10.84"); animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  29.31% { d: path("M2.46 11.12C2 11.45 1.86 12.06 2.15 12.54C4.26 16.11 7.99 18.37 12 18.44C16.01 18.37 19.74 16.11 21.85 12.54C22.14 12.06 22 11.46 21.54 11.12C19.12 9.38 17.89 8.59 16.06 7.16C15.04 6.35 13.61 6.41 12.69 7.29C12.3 7.66 11.7 7.66 11.31 7.29C10.39 6.42 8.96 6.36 7.94 7.16C6.11 8.59 4.88 9.38 2.46 11.12"); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  38.79% { d: path("M2.46 10.84C2 11.45 1.86 12.06 2.15 12.64C4.26 17.38 7.99 21.03 12 21.61C16.01 21.03 19.74 17.38 21.85 12.64C22.14 12.06 22 11.46 21.54 10.84C19.12 7.81 17.89 6.53 16.06 4.51C15.04 3.48 13.61 3.33 12.69 4.14C12.3 4.5 11.7 4.5 11.31 4.14C10.39 3.34 8.96 3.49 7.94 4.51C6.11 6.53 4.88 7.81 2.46 10.84"); animation-timing-function: linear; }
  42.24% { d: path("M2.46 10.84C2 11.45 1.86 12.06 2.15 12.64C4.26 17.38 7.99 21.03 12 21.61C16.01 21.03 19.74 17.38 21.85 12.64C22.14 12.06 22 11.46 21.54 10.84C19.12 7.81 17.89 6.53 16.06 4.51C15.04 3.48 13.61 3.33 12.69 4.14C12.3 4.5 11.7 4.5 11.31 4.14C10.39 3.34 8.96 3.49 7.94 4.51C6.11 6.53 4.88 7.81 2.46 10.84"); animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  50.86% { d: path("M2.46 11.12C2 11.45 1.86 12.06 2.15 12.54C4.26 16.11 7.99 18.37 12 18.44C16.01 18.37 19.74 16.11 21.85 12.54C22.14 12.06 22 11.46 21.54 11.12C19.12 9.38 17.89 8.59 16.06 7.16C15.04 6.35 13.61 6.41 12.69 7.29C12.3 7.66 11.7 7.66 11.31 7.29C10.39 6.42 8.96 6.36 7.94 7.16C6.11 8.59 4.88 9.38 2.46 11.12"); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  60.34% { d: path("M2.46 10.84C2 11.45 1.86 12.06 2.15 12.64C4.26 17.38 7.99 21.03 12 21.61C16.01 21.03 19.74 17.38 21.85 12.64C22.14 12.06 22 11.46 21.54 10.84C19.12 7.81 17.89 6.53 16.06 4.51C15.04 3.48 13.61 3.33 12.69 4.14C12.3 4.5 11.7 4.5 11.31 4.14C10.39 3.34 8.96 3.49 7.94 4.51C6.11 6.53 4.88 7.81 2.46 10.84"); animation-timing-function: linear; }
  74.14% { d: path("M2.46 10.84C2 11.45 1.86 12.06 2.15 12.64C4.26 17.38 7.99 21.03 12 21.61C16.01 21.03 19.74 17.38 21.85 12.64C22.14 12.06 22 11.46 21.54 10.84C19.12 7.81 17.89 6.53 16.06 4.51C15.04 3.48 13.61 3.33 12.69 4.14C12.3 4.5 11.7 4.5 11.31 4.14C10.39 3.34 8.96 3.49 7.94 4.51C6.11 6.53 4.88 7.81 2.46 10.84"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.1%, 100% { d: path("M2.46 11.16C2 11.45 1.86 12.06 2.15 12.53C4.26 15.94 7.99 18.01 12 18.01C16.01 18.01 19.74 15.94 21.85 12.53C22.14 12.06 22 11.46 21.54 11.16C19.12 9.59 17.89 8.88 16.06 7.52C15.04 6.75 13.61 6.83 12.69 7.72C12.3 8.09 11.7 8.09 11.31 7.72C10.39 6.84 8.96 6.75 7.94 7.52C6.11 8.88 4.88 9.59 2.46 11.16"); }
}
@keyframes la-mouth-open {
  0% { d: path("M2 12C8.6 13.33 15.4 13.33 22 12C15.4 13.33 8.6 13.33 2 12Z"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  5.17% { d: path("M2 12C8.6 13.33 15.4 13.33 22 12C15.4 13.33 8.6 13.33 2 12Z"); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  17.24% { d: path("M2 12C8.6 6.53 15.4 6.53 22 12C15.4 19.33 8.6 19.33 2 12Z"); animation-timing-function: linear; }
  20.69% { d: path("M2 12C8.6 6.53 15.4 6.53 22 12C15.4 19.33 8.6 19.33 2 12Z"); animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  29.31% { d: path("M2 12C8.6 12.52 15.4 12.52 22 12C15.4 14.05 8.6 14.05 2 12Z"); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  38.79% { d: path("M2 12C8.6 6.53 15.4 6.53 22 12C15.4 19.33 8.6 19.33 2 12Z"); animation-timing-function: linear; }
  42.24% { d: path("M2 12C8.6 6.53 15.4 6.53 22 12C15.4 19.33 8.6 19.33 2 12Z"); animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  50.86% { d: path("M2 12C8.6 12.52 15.4 12.52 22 12C15.4 14.05 8.6 14.05 2 12Z"); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  60.34% { d: path("M2 12C8.6 6.53 15.4 6.53 22 12C15.4 19.33 8.6 19.33 2 12Z"); animation-timing-function: linear; }
  74.14% { d: path("M2 12C8.6 6.53 15.4 6.53 22 12C15.4 19.33 8.6 19.33 2 12Z"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.1%, 100% { d: path("M2 12C8.6 13.33 15.4 13.33 22 12C15.4 13.33 8.6 13.33 2 12Z"); }
}
@keyframes la-mouth-teeth {
  0% { d: path("M5.8 13C9.93 13.3 14.07 13.3 18.2 13L17.6 13C14.07 13.5 9.93 13.5 6.4 13Z"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  5.17% { d: path("M5.8 13C9.93 13.3 14.07 13.3 18.2 13L17.6 13C14.07 13.5 9.93 13.5 6.4 13Z"); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  17.24% { d: path("M5.8 8.8C9.93 9.1 14.07 9.1 18.2 8.8L17.6 11.4C14.07 11.9 9.93 11.9 6.4 11.4Z"); animation-timing-function: linear; }
  20.69% { d: path("M5.8 8.8C9.93 9.1 14.07 9.1 18.2 8.8L17.6 11.4C14.07 11.9 9.93 11.9 6.4 11.4Z"); animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  29.31% { d: path("M5.8 12.5C9.93 12.8 14.07 12.8 18.2 12.5L17.6 12.81C14.07 13.31 9.93 13.31 6.4 12.81Z"); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  38.79% { d: path("M5.8 8.8C9.93 9.1 14.07 9.1 18.2 8.8L17.6 11.4C14.07 11.9 9.93 11.9 6.4 11.4Z"); animation-timing-function: linear; }
  42.24% { d: path("M5.8 8.8C9.93 9.1 14.07 9.1 18.2 8.8L17.6 11.4C14.07 11.9 9.93 11.9 6.4 11.4Z"); animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  50.86% { d: path("M5.8 12.5C9.93 12.8 14.07 12.8 18.2 12.5L17.6 12.81C14.07 13.31 9.93 13.31 6.4 12.81Z"); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  60.34% { d: path("M5.8 8.8C9.93 9.1 14.07 9.1 18.2 8.8L17.6 11.4C14.07 11.9 9.93 11.9 6.4 11.4Z"); animation-timing-function: linear; }
  74.14% { d: path("M5.8 8.8C9.93 9.1 14.07 9.1 18.2 8.8L17.6 11.4C14.07 11.9 9.93 11.9 6.4 11.4Z"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.1%, 100% { d: path("M5.8 13C9.93 13.3 14.07 13.3 18.2 13L17.6 13C14.07 13.5 9.93 13.5 6.4 13Z"); }
}
@keyframes la-mouth-line {
  0% { d: path("M2 12C8.6 13.33 15.4 13.33 22 12"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  5.17% { d: path("M2 12C8.6 13.33 15.4 13.33 22 12"); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  17.24% { d: path("M2 12C8.6 6.53 15.4 6.53 22 12"); animation-timing-function: linear; }
  20.69% { d: path("M2 12C8.6 6.53 15.4 6.53 22 12"); animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  29.31% { d: path("M2 12C8.6 12.52 15.4 12.52 22 12"); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  38.79% { d: path("M2 12C8.6 6.53 15.4 6.53 22 12"); animation-timing-function: linear; }
  42.24% { d: path("M2 12C8.6 6.53 15.4 6.53 22 12"); animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  50.86% { d: path("M2 12C8.6 12.52 15.4 12.52 22 12"); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  60.34% { d: path("M2 12C8.6 6.53 15.4 6.53 22 12"); animation-timing-function: linear; }
  74.14% { d: path("M2 12C8.6 6.53 15.4 6.53 22 12"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.1%, 100% { d: path("M2 12C8.6 13.33 15.4 13.33 22 12"); }
}
@keyframes la-mouth-laugh-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.72% { opacity: 1; animation-timing-function: steps(1, end); }
  93.97%, 100% { opacity: 0; }
}
@keyframes la-mouth-closed-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.72% { opacity: 0; animation-timing-function: steps(1, end); }
  93.97%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-mouth .la-mouth__fx-laugh-lips, .la-mouth .la-mouth__fx-laugh-hole, .la-mouth .la-mouth__teeth, .la-mouth .la-mouth__fx-laugh-line, .la-mouth .la-mouth__fx-laugh, .la-mouth .la-mouth__closed { animation: none !important; } }
`

export function MouthIcon({ size = 24, animate, className, ...props }: MouthIconProps) {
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
      className={`la-mouth${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-mouth-teeth-${uid}`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path fill="#fff" stroke="none" d="M-6-6h36v36h-36z" />
          <path className="la-mouth__teeth" fill="#000" stroke="none" d="M5.8 13C9.93 13.3 14.07 13.3 18.2 13L17.6 13C14.07 13.5 9.93 13.5 6.4 13Z" />
        </mask>
      </defs>
      <g className="la-mouth__closed">
        <path d="M2 12a50.5 50.5 0 0 0 20 0 1 1 0 0 0-1-1" />
        <path d="M2.457 11.159a1 1 0 0 0-.307 1.369 11.59 11.59 0 0 0 19.7 0 1 1 0 0 0-.308-1.368c-2.426-1.568-3.65-2.284-5.479-3.644a2.6 2.6 0 0 0-3.373.208 1 1 0 0 1-1.38 0 2.62 2.62 0 0 0-3.373-.208c-1.83 1.36-3.053 2.076-5.48 3.643" />
      </g>
      <g className="la-mouth__fx-laugh">
        <path className="la-mouth__fx-laugh-lips" d="M2.46 11.16C2 11.45 1.86 12.06 2.15 12.53C4.26 15.94 7.99 18.01 12 18.01C16.01 18.01 19.74 15.94 21.85 12.53C22.14 12.06 22 11.46 21.54 11.16C19.12 9.59 17.89 8.88 16.06 7.52C15.04 6.75 13.61 6.83 12.69 7.72C12.3 8.09 11.7 8.09 11.31 7.72C10.39 6.84 8.96 6.75 7.94 7.52C6.11 8.88 4.88 9.59 2.46 11.16" />
        <g mask={`url(#la-mouth-teeth-${uid})`}>
          <path className="la-mouth__fx-laugh-hole" fill="currentColor" d="M2 12C8.6 13.33 15.4 13.33 22 12C15.4 13.33 8.6 13.33 2 12Z" />
        </g>
        <path className="la-mouth__fx-laugh-line" d="M2 12C8.6 13.33 15.4 13.33 22 12" />
        <path className="la-mouth__fx-laugh-corner" d="M22 12a1 1 0 0 0-1-1" />
      </g>
    </svg>
  )
}

export default MouthIcon
