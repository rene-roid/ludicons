import { type SVGProps, useId } from 'react'

export interface MouthOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hush: the slash pulls out, the lips heal and open wide to speak, like mouth; then the slash strikes and the mouth is shut at
// once. The mouth is drawn half open and wide open, and jumps from one state to the next.
const css = `
.la-mouth-off .la-mouth-off__fx-half, .la-mouth-off .la-mouth-off__fx-wide { opacity: 0; }
.la-mouth-off:hover .la-mouth-off__closed, .la-mouth-off.la-on .la-mouth-off__closed { animation: la-mouth-off-closed 0.95s both; }
.la-mouth-off:hover .la-mouth-off__fx-half, .la-mouth-off.la-on .la-mouth-off__fx-half { animation: la-mouth-off-half 0.95s both; }
.la-mouth-off:hover .la-mouth-off__fx-wide, .la-mouth-off.la-on .la-mouth-off__fx-wide { animation: la-mouth-off-wide 0.95s both; }
.la-mouth-off:hover .la-mouth-off__slash, .la-mouth-off.la-on .la-mouth-off__slash { animation: la-mouth-off-slash 0.95s both; }
@keyframes la-mouth-off-closed {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  13.684% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  73.684% { opacity: 1; transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.737%, 100% { opacity: 1; transform: none; }
}
@keyframes la-mouth-off-half {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  13.684% { opacity: 1; animation-timing-function: steps(1, end); }
  20% { opacity: 0; animation-timing-function: steps(1, end); }
  34.737% { opacity: 1; animation-timing-function: steps(1, end); }
  42.105%, 100% { opacity: 0; }
}
@keyframes la-mouth-off-wide {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  20% { opacity: 1; animation-timing-function: steps(1, end); }
  34.737% { opacity: 0; animation-timing-function: steps(1, end); }
  42.105% { opacity: 1; animation-timing-function: steps(1, end); }
  73.684%, 100% { opacity: 0; }
}
@keyframes la-mouth-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.947% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  19.053% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  65.263% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.842%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-mouth-off .la-mouth-off__closed, .la-mouth-off .la-mouth-off__fx-half, .la-mouth-off .la-mouth-off__fx-wide, .la-mouth-off .la-mouth-off__slash { animation: none !important; } }
`

export function MouthOffIcon({ size = 24, animate, className, ...props }: MouthOffIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const teeth1Id = `la-mouth-off-teeth1-${uid}`
  const teeth2Id = `la-mouth-off-teeth2-${uid}`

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
        <mask id={teeth1Id} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path fill="#000" stroke="none" d="M5.8 10.9C9.93 11.2 14.07 11.2 18.2 10.9L17.6 12.2C14.07 12.7 9.93 12.7 6.4 12.2Z" />
        </mask>
        <mask id={teeth2Id} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path fill="#000" stroke="none" d="M5.8 8.8C9.93 9.1 14.07 9.1 18.2 8.8L17.6 11.4C14.07 11.9 9.93 11.9 6.4 11.4Z" />
        </mask>
      </defs>
      <g className="la-mouth-off__closed">
        <path d="M13.074 7.417a2.6 2.6 0 0 1 2.989.099c1.829 1.36 3.053 2.076 5.479 3.644a1 1 0 0 1 .308 1.368 11.6 11.6 0 0 1-1.617 2.05" />
        <path d="M2 12a50.5 50.5 0 0 0 10.99.99" />
        <path d="M21 11a1 1 0 0 1 1 1 51 51 0 0 1-3.734.61" />
        <path d="M7.695 7.695c-1.7 1.247-2.92 1.967-5.238 3.464a1 1 0 0 0-.307 1.369 11.6 11.6 0 0 0 14.766 4.388" />
      </g>
      <g className="la-mouth-off__fx-half">
        <path className="la-mouth-off__fx-half-p" d="M2.46 11C2 11.45 1.86 12.06 2.15 12.59C4.26 16.66 7.99 19.52 12 19.81C16.01 19.52 19.74 16.66 21.85 12.59C22.14 12.06 22 11.46 21.54 11C19.12 8.7 17.89 7.71 16.06 6.01C15.04 5.12 13.61 5.08 12.69 5.93C12.3 6.29 11.7 6.29 11.31 5.93C10.39 5.09 8.96 5.12 7.94 6.01C6.11 7.71 4.88 8.7 2.46 11" />
        <g mask={`url(#${teeth1Id})`}>
          <path className="la-mouth-off__fx-half-p" fill="currentColor" d="M2 12C8.6 9.93 15.4 9.93 22 12C15.4 16.33 8.6 16.33 2 12Z" />
        </g>
      </g>
      <g className="la-mouth-off__fx-wide">
        <path className="la-mouth-off__fx-wide-p" d="M2.46 10.84C2 11.45 1.86 12.06 2.15 12.64C4.26 17.38 7.99 21.03 12 21.61C16.01 21.03 19.74 17.38 21.85 12.64C22.14 12.06 22 11.46 21.54 10.84C19.12 7.81 17.89 6.53 16.06 4.51C15.04 3.48 13.61 3.33 12.69 4.14C12.3 4.5 11.7 4.5 11.31 4.14C10.39 3.34 8.96 3.49 7.94 4.51C6.11 6.53 4.88 7.81 2.46 10.84" />
        <g mask={`url(#${teeth2Id})`}>
          <path className="la-mouth-off__fx-wide-p" fill="currentColor" d="M2 12C8.6 6.53 15.4 6.53 22 12C15.4 19.33 8.6 19.33 2 12Z" />
        </g>
      </g>
      <path className="la-mouth-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default MouthOffIcon
