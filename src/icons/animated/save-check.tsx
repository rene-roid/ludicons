import { type SVGProps, useId } from 'react'

export interface SaveCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Saving, shared by the save-* disks: a 1, a 0 and a 1 drop into the top of the floppy and each fills it by a third
// until it is solid. Then the tick, pulled back, flicks out: saved, and the disk takes the knock.
const css = `
.la-save-check { overflow: visible; }
.la-save-check__fx-bit-a, .la-save-check__fx-bit-b, .la-save-check__fx-bit-c { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-save-check__fx-ink { opacity: 0; }
.la-save-check:hover .la-save-check__fx-bit-a, .la-save-check.la-on .la-save-check__fx-bit-a { animation: la-save-check-bit-a 1.2s both; }
.la-save-check:hover .la-save-check__fx-bit-b, .la-save-check.la-on .la-save-check__fx-bit-b { animation: la-save-check-bit-b 1.2s both; }
.la-save-check:hover .la-save-check__fx-bit-c, .la-save-check.la-on .la-save-check__fx-bit-c { animation: la-save-check-bit-c 1.2s both; }
.la-save-check:hover .la-save-check__level, .la-save-check.la-on .la-save-check__level { animation: la-save-check-level 1.2s both; }
.la-save-check:hover .la-save-check__fx-ink, .la-save-check.la-on .la-save-check__fx-ink { animation: la-save-check-ink 1.2s both; }
.la-save-check:hover .la-save-check__disk, .la-save-check.la-on .la-save-check__disk { animation: la-save-check-disk 1.2s both; }
.la-save-check:hover .la-save-check__check, .la-save-check.la-on .la-save-check__check { animation: la-save-check-check 1.2s both; }
@keyframes la-save-check-bit-a {
  0% { opacity: 0; transform: translateY(-5px) scale(.3); animation-timing-function: steps(1, end); }
  1.67% { opacity: 1; transform: translateY(-5px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  7.5% { opacity: 1; transform: translateY(-5px) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  21.67% { opacity: 1; transform: translateY(6px) scale(1); animation-timing-function: steps(1, end); }
  21.75%, 100% { opacity: 0; transform: translateY(6px) scale(1); }
}
@keyframes la-save-check-bit-b {
  0% { opacity: 0; transform: translateY(-5px) scale(.3); animation-timing-function: steps(1, end); }
  12.5% { opacity: 1; transform: translateY(-5px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.33% { opacity: 1; transform: translateY(-5px) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32.5% { opacity: 1; transform: translateY(6px) scale(1); animation-timing-function: steps(1, end); }
  32.58%, 100% { opacity: 0; transform: translateY(6px) scale(1); }
}
@keyframes la-save-check-bit-c {
  0% { opacity: 0; transform: translateY(-5px) scale(.3); animation-timing-function: steps(1, end); }
  23.33% { opacity: 1; transform: translateY(-5px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.17% { opacity: 1; transform: translateY(-5px) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43.33% { opacity: 1; transform: translateY(6px) scale(1); animation-timing-function: steps(1, end); }
  43.42%, 100% { opacity: 0; transform: translateY(6px) scale(1); }
}
@keyframes la-save-check-level {
  0% { transform: none; animation-timing-function: steps(1, end); }
  18.33% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.83% { transform: translate(0px, -7px); }
  29.17% { transform: translate(0px, -7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.67% { transform: translate(0px, -13px); }
  40% { transform: translate(0px, -13px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47.5% { transform: translate(0px, -20px); }
  76.67% { transform: translate(0px, -20px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.67%, 100% { transform: none; }
}
@keyframes la-save-check-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18.33% { opacity: 1; animation-timing-function: steps(1, end); }
  96.67%, 100% { opacity: 0; }
}
@keyframes la-save-check-disk {
  0%, 53.33% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58.33% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75%, 100% { transform: none; }
}
@keyframes la-save-check-check {
  0%, 25% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  39.17% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -0.42; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -0.44; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53.33%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-save-check .la-save-check__fx-bit-a, .la-save-check .la-save-check__fx-bit-b, .la-save-check .la-save-check__fx-bit-c, .la-save-check .la-save-check__level, .la-save-check .la-save-check__fx-ink, .la-save-check .la-save-check__disk, .la-save-check .la-save-check__check { animation: none !important; } }
`

export function SaveCheckIcon({ size = 24, animate, className, ...props }: SaveCheckIconProps) {
  const id = `la-save-check-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-save-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-above`}><rect x="0" y="-24" width="24" height="25.6" /></clipPath>
        <clipPath id={`${id}-level`}><rect className="la-save-check__level" x="0" y="22" width="24" height="40" /></clipPath>
        <mask id={`${id}-badge`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle cx="19" cy="19" r="5.7" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g clipPath={`url(#${id}-above)`}>
        <path className="la-save-check__fx-bit-a" d="M7.5 -1.3L9 -2.5V2.5" />
        <path className="la-save-check__fx-bit-b" d="M13.6 -2.4a1.75 2.4 0 1 0 0 4.8a1.75 2.4 0 1 0 0-4.8z" />
        <path className="la-save-check__fx-bit-c" d="M9.1 -1.3L10.6 -2.5V2.5" />
      </g>
      <g className="la-save-check__disk">
        <path d="M12.5 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10.2a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4v4.35" />
        <path d="M17 15.13V14a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" />
        <path d="M7 3v4a1 1 0 0 0 1 1h7" />
        <g clipPath={`url(#${id}-level)`}>
          <path className="la-save-check__fx-ink" mask={`url(#${id}-badge)`} fill="currentColor" stroke="none" fillRule="evenodd" d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8 13h8a1 1 0 0 1 1 1v7H7v-7a1 1 0 0 1 1-1zM7 3h8.5v5H8a1 1 0 0 1-1-1z" />
        </g>
        <path className="la-save-check__check" pathLength={1} d="m16 19 2 2 4-4" />
      </g>
    </svg>
  )
}

export default SaveCheckIcon
