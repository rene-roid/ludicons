import { type SVGProps, useId } from 'react'

export interface SaveOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Not saved: the slash pulls out and the floppy is whole again; a 1 and a 0 drop into it and each fills it by a
// third, but as the next 1 is on its way the slash strikes: the ink goes out at once and the 1 bounces off.
const css = `
.la-save-off { overflow: visible; }
.la-save-off__fx-bit-a, .la-save-off__fx-bit-b, .la-save-off__fx-bit-c { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-save-off__fx-ink { opacity: 0; }
.la-save-off__fx-whole { opacity: 0; }
.la-save-off:hover .la-save-off__fx-bit-a, .la-save-off.la-on .la-save-off__fx-bit-a { animation: la-save-off-bit-a 1.1s both; }
.la-save-off:hover .la-save-off__fx-bit-b, .la-save-off.la-on .la-save-off__fx-bit-b { animation: la-save-off-bit-b 1.1s both; }
.la-save-off:hover .la-save-off__fx-bit-c, .la-save-off.la-on .la-save-off__fx-bit-c { animation: la-save-off-bit-c 1.1s both; }
.la-save-off:hover .la-save-off__level, .la-save-off.la-on .la-save-off__level { animation: la-save-off-level 1.1s both; }
.la-save-off:hover .la-save-off__fx-ink, .la-save-off.la-on .la-save-off__fx-ink { animation: la-save-off-ink 1.1s both; }
.la-save-off:hover .la-save-off__jolt, .la-save-off.la-on .la-save-off__jolt { animation: la-save-off-jolt 1.1s both; }
.la-save-off:hover .la-save-off__cut, .la-save-off.la-on .la-save-off__cut { animation: la-save-off-cut 1.1s both; }
.la-save-off:hover .la-save-off__fx-whole, .la-save-off.la-on .la-save-off__fx-whole { animation: la-save-off-whole 1.1s both; }
.la-save-off:hover .la-save-off__slash, .la-save-off.la-on .la-save-off__slash { animation: la-save-off-slash 1.1s both; }
@keyframes la-save-off-bit-a {
  0% { opacity: 0; transform: translateY(-5px) scale(.3); animation-timing-function: steps(1, end); }
  6.36% { opacity: 1; transform: translateY(-5px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12.73% { opacity: 1; transform: translateY(-5px) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28.18% { opacity: 1; transform: translateY(6px) scale(1); animation-timing-function: steps(1, end); }
  28.27%, 100% { opacity: 0; transform: translateY(6px) scale(1); }
}
@keyframes la-save-off-bit-b {
  0% { opacity: 0; transform: translateY(-5px) scale(.3); animation-timing-function: steps(1, end); }
  20% { opacity: 1; transform: translateY(-5px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.36% { opacity: 1; transform: translateY(-5px) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41.82% { opacity: 1; transform: translateY(6px) scale(1); animation-timing-function: steps(1, end); }
  41.91%, 100% { opacity: 0; transform: translateY(6px) scale(1); }
}
@keyframes la-save-off-bit-c {
  0% { opacity: 0; transform: translateY(-5px) scale(.3); animation-timing-function: steps(1, end); }
  36.36% { opacity: 1; transform: translateY(-5px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.73% { opacity: 1; transform: translateY(-5px) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58.18% { opacity: 1; transform: translateY(-1.8px) scale(1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70.91% { opacity: 1; transform: translate(6px, -6px) rotate(150deg) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86.36% { opacity: 1; transform: translate(10px, -1px) rotate(300deg) scale(.4); animation-timing-function: steps(1, end); }
  86.45%, 100% { opacity: 0; transform: none; }
}
@keyframes la-save-off-level {
  0% { transform: none; animation-timing-function: steps(1, end); }
  24.55% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.73% { transform: translate(0px, -7px); }
  38.18% { transform: translate(0px, -7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.36% { transform: translate(0px, -13px); }
  59.09%, 100% { transform: none; }
}
@keyframes la-save-off-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  24.55% { opacity: 1; animation-timing-function: steps(1, end); }
  59.09%, 100% { opacity: 0; }
}
@keyframes la-save-off-jolt {
  0%, 59.09% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.64% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82.73%, 100% { transform: none; }
}
@keyframes la-save-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10% { opacity: 0; animation-timing-function: steps(1, end); }
  59.09%, 100% { opacity: 1; }
}
@keyframes la-save-off-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10% { opacity: 1; animation-timing-function: steps(1, end); }
  59.09%, 100% { opacity: 0; }
}
@keyframes la-save-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  10.09% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  51.82% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.96; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  59.09%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-save-off .la-save-off__fx-bit-a, .la-save-off .la-save-off__fx-bit-b, .la-save-off .la-save-off__fx-bit-c, .la-save-off .la-save-off__level, .la-save-off .la-save-off__fx-ink, .la-save-off .la-save-off__jolt, .la-save-off .la-save-off__cut, .la-save-off .la-save-off__fx-whole, .la-save-off .la-save-off__slash { animation: none !important; } }
`

export function SaveOffIcon({ size = 24, animate, className, ...props }: SaveOffIconProps) {
  const id = `la-save-off-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-save-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-above`}><rect x="0" y="-24" width="24" height="25.6" /></clipPath>
        <clipPath id={`${id}-level`}><rect className="la-save-off__level" x="0" y="22" width="24" height="40" /></clipPath>
      </defs>
      <g clipPath={`url(#${id}-above)`}>
        <path className="la-save-off__fx-bit-a" d="M7.5 -1.3L9 -2.5V2.5" />
        <path className="la-save-off__fx-bit-b" d="M13.6 -2.4a1.75 2.4 0 1 0 0 4.8a1.75 2.4 0 1 0 0-4.8z" />
        <path className="la-save-off__fx-bit-c" d="M11.5 -1.3L13 -2.5V2.5" />
      </g>
      <g className="la-save-off__jolt">
        <g className="la-save-off__cut">
          <path d="M13 13H8a1 1 0 0 0-1 1v7" />
          <path d="M14 8h1" />
          <path d="M17 21v-4" />
          <path d="M20.41 20.41A2 2 0 0 1 19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 .59-1.41" />
          <path d="M9 3h6.2a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V15" />
        </g>
        <path className="la-save-off__fx-whole" d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7M7 3v4a1 1 0 0 0 1 1h7" />
        <g clipPath={`url(#${id}-level)`}>
          <path className="la-save-off__fx-ink" fill="currentColor" stroke="none" fillRule="evenodd" d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8 13h8a1 1 0 0 1 1 1v7H7v-7a1 1 0 0 1 1-1zM7 3h8.5v5H8a1 1 0 0 1-1-1z" />
        </g>
        <path className="la-save-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default SaveOffIcon
