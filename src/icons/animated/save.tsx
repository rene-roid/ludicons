import { type SVGProps, useId } from 'react'

export interface SaveIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Saving, shared by the save-* disks: a 1, a 0 and a 1 drop into the top of the floppy and each fills it by a third
// until it is solid. The last one lands with a thud, and once it is written the ink runs out.
const css = `
.la-save { overflow: visible; }
.la-save__fx-bit-a, .la-save__fx-bit-b, .la-save__fx-bit-c { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-save__fx-ink { opacity: 0; }
.la-save:hover .la-save__fx-bit-a, .la-save.la-on .la-save__fx-bit-a { animation: la-save-bit-a 1.15s both; }
.la-save:hover .la-save__fx-bit-b, .la-save.la-on .la-save__fx-bit-b { animation: la-save-bit-b 1.15s both; }
.la-save:hover .la-save__fx-bit-c, .la-save.la-on .la-save__fx-bit-c { animation: la-save-bit-c 1.15s both; }
.la-save:hover .la-save__level, .la-save.la-on .la-save__level { animation: la-save-level 1.15s both; }
.la-save:hover .la-save__fx-ink, .la-save.la-on .la-save__fx-ink { animation: la-save-ink 1.15s both; }
.la-save:hover .la-save__disk, .la-save.la-on .la-save__disk { animation: la-save-disk 1.15s both; }
@keyframes la-save-bit-a {
  0% { opacity: 0; transform: translateY(-5px) scale(.3); animation-timing-function: steps(1, end); }
  1.74% { opacity: 1; transform: translateY(-5px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  7.83% { opacity: 1; transform: translateY(-5px) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22.61% { opacity: 1; transform: translateY(6px) scale(1); animation-timing-function: steps(1, end); }
  22.7%, 100% { opacity: 0; transform: translateY(6px) scale(1); }
}
@keyframes la-save-bit-b {
  0% { opacity: 0; transform: translateY(-5px) scale(.3); animation-timing-function: steps(1, end); }
  13.04% { opacity: 1; transform: translateY(-5px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.13% { opacity: 1; transform: translateY(-5px) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33.91% { opacity: 1; transform: translateY(6px) scale(1); animation-timing-function: steps(1, end); }
  34%, 100% { opacity: 0; transform: translateY(6px) scale(1); }
}
@keyframes la-save-bit-c {
  0% { opacity: 0; transform: translateY(-5px) scale(.3); animation-timing-function: steps(1, end); }
  24.35% { opacity: 1; transform: translateY(-5px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.43% { opacity: 1; transform: translateY(-5px) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45.22% { opacity: 1; transform: translateY(6px) scale(1); animation-timing-function: steps(1, end); }
  45.3%, 100% { opacity: 0; transform: translateY(6px) scale(1); }
}
@keyframes la-save-level {
  0% { transform: none; animation-timing-function: steps(1, end); }
  19.13% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.96% { transform: translate(0px, -7px); }
  30.43% { transform: translate(0px, -7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.26% { transform: translate(0px, -13px); }
  41.74% { transform: translate(0px, -13px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.57% { transform: translate(0px, -20px); }
  74.78% { transform: translate(0px, -20px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.52%, 100% { transform: none; }
}
@keyframes la-save-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  19.13% { opacity: 1; animation-timing-function: steps(1, end); }
  96.52%, 100% { opacity: 0; }
}
@keyframes la-save-disk {
  0%, 41.74% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.96% { transform: translate(0px, 1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.35%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-save .la-save__fx-bit-a, .la-save .la-save__fx-bit-b, .la-save .la-save__fx-bit-c, .la-save .la-save__level, .la-save .la-save__fx-ink, .la-save .la-save__disk { animation: none !important; } }
`

export function SaveIcon({ size = 24, animate, className, ...props }: SaveIconProps) {
  const id = `la-save-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-save${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-above`}><rect x="0" y="-24" width="24" height="25.6" /></clipPath>
        <clipPath id={`${id}-level`}><rect className="la-save__level" x="0" y="22" width="24" height="40" /></clipPath>
      </defs>
      <g clipPath={`url(#${id}-above)`}>
        <path className="la-save__fx-bit-a" d="M7.5 -1.3L9 -2.5V2.5" />
        <path className="la-save__fx-bit-b" d="M13.6 -2.4a1.75 2.4 0 1 0 0 4.8a1.75 2.4 0 1 0 0-4.8z" />
        <path className="la-save__fx-bit-c" d="M9.1 -1.3L10.6 -2.5V2.5" />
      </g>
      <g className="la-save__disk">
        <path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
        <path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" />
        <path d="M7 3v4a1 1 0 0 0 1 1h7" />
        <g clipPath={`url(#${id}-level)`}>
          <path className="la-save__fx-ink" fill="currentColor" stroke="none" fillRule="evenodd" d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8 13h8a1 1 0 0 1 1 1v7H7v-7a1 1 0 0 1 1-1zM7 3h8.5v5H8a1 1 0 0 1-1-1z" />
        </g>
      </g>
    </svg>
  )
}

export default SaveIcon
