import { type SVGProps, useId } from 'react'

export interface SavePlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One more, please: a 1 and a 0 drop into the top of the floppy and each fills it by a third, then the plus is pushed
// like a button and calls one more in, which tops the disk up until it is solid; then the ink runs out.
const css = `
.la-save-plus { overflow: visible; }
.la-save-plus__fx-bit-a, .la-save-plus__fx-bit-b, .la-save-plus__fx-bit-c { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-save-plus__fx-ink { opacity: 0; }
.la-save-plus__fx-button { opacity: 0; transform-box: view-box; transform-origin: 19px 19px; }
.la-save-plus:hover .la-save-plus__fx-bit-a, .la-save-plus.la-on .la-save-plus__fx-bit-a { animation: la-save-plus-bit-a 1.2s both; }
.la-save-plus:hover .la-save-plus__fx-bit-b, .la-save-plus.la-on .la-save-plus__fx-bit-b { animation: la-save-plus-bit-b 1.2s both; }
.la-save-plus:hover .la-save-plus__fx-bit-c, .la-save-plus.la-on .la-save-plus__fx-bit-c { animation: la-save-plus-bit-c 1.2s both; }
.la-save-plus:hover .la-save-plus__level, .la-save-plus.la-on .la-save-plus__level { animation: la-save-plus-level 1.2s both; }
.la-save-plus:hover .la-save-plus__fx-ink, .la-save-plus.la-on .la-save-plus__fx-ink { animation: la-save-plus-ink 1.2s both; }
.la-save-plus:hover .la-save-plus__disk, .la-save-plus.la-on .la-save-plus__disk { animation: la-save-plus-disk 1.2s both; }
.la-save-plus:hover .la-save-plus__fx-button, .la-save-plus.la-on .la-save-plus__fx-button { animation: la-save-plus-button 1.2s both; }
.la-save-plus:hover .la-save-plus__plus, .la-save-plus.la-on .la-save-plus__plus { animation: la-save-plus-plus 1.2s both; }
@keyframes la-save-plus-bit-a {
  0% { opacity: 0; transform: translateY(-5px) scale(.3); animation-timing-function: steps(1, end); }
  1.67% { opacity: 1; transform: translateY(-5px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  7.5% { opacity: 1; transform: translateY(-5px) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  21.67% { opacity: 1; transform: translateY(6px) scale(1); animation-timing-function: steps(1, end); }
  21.75%, 100% { opacity: 0; transform: translateY(6px) scale(1); }
}
@keyframes la-save-plus-bit-b {
  0% { opacity: 0; transform: translateY(-5px) scale(.3); animation-timing-function: steps(1, end); }
  12.5% { opacity: 1; transform: translateY(-5px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.33% { opacity: 1; transform: translateY(-5px) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32.5% { opacity: 1; transform: translateY(6px) scale(1); animation-timing-function: steps(1, end); }
  32.58%, 100% { opacity: 0; transform: translateY(6px) scale(1); }
}
@keyframes la-save-plus-bit-c {
  0% { opacity: 0; transform: translateY(-5px) scale(.3); animation-timing-function: steps(1, end); }
  41.67% { opacity: 1; transform: translateY(-5px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47.5% { opacity: 1; transform: translateY(-5px) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61.67% { opacity: 1; transform: translateY(6px) scale(1); animation-timing-function: steps(1, end); }
  61.75%, 100% { opacity: 0; transform: translateY(6px) scale(1); }
}
@keyframes la-save-plus-level {
  0% { transform: none; animation-timing-function: steps(1, end); }
  18.33% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.83% { transform: translate(0px, -7px); }
  29.17% { transform: translate(0px, -7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.67% { transform: translate(0px, -13px); }
  58.33% { transform: translate(0px, -13px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.83% { transform: translate(0px, -20px); }
  76.67% { transform: translate(0px, -20px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.67%, 100% { transform: none; }
}
@keyframes la-save-plus-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18.33% { opacity: 1; animation-timing-function: steps(1, end); }
  96.67%, 100% { opacity: 0; }
}
@keyframes la-save-plus-disk {
  0%, 58.33% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.33% { transform: translate(0px, 1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-save-plus-button {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  33.33% { opacity: 1; transform: scale(.75); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.83% { opacity: 1; transform: scale(1); }
  71.67% { opacity: 1; transform: scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78.33% { opacity: 1; transform: scale(.75); animation-timing-function: steps(1, end); }
  78.42%, 100% { opacity: 0; transform: scale(.75); }
}
@keyframes la-save-plus-plus {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  33.33% { opacity: 0; animation-timing-function: steps(1, end); }
  78.33%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-save-plus .la-save-plus__fx-bit-a, .la-save-plus .la-save-plus__fx-bit-b, .la-save-plus .la-save-plus__fx-bit-c, .la-save-plus .la-save-plus__level, .la-save-plus .la-save-plus__fx-ink, .la-save-plus .la-save-plus__disk, .la-save-plus .la-save-plus__fx-button, .la-save-plus .la-save-plus__plus { animation: none !important; } }
`

export function SavePlusIcon({ size = 24, animate, className, ...props }: SavePlusIconProps) {
  const id = `la-save-plus-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-save-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-above`}><rect x="0" y="-24" width="24" height="25.6" /></clipPath>
        <clipPath id={`${id}-level`}><rect className="la-save-plus__level" x="0" y="22" width="24" height="40" /></clipPath>
        <mask id={`${id}-badge`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle cx="19" cy="19" r="6.1" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g clipPath={`url(#${id}-above)`}>
        <path className="la-save-plus__fx-bit-a" d="M7.5 -1.3L9 -2.5V2.5" />
        <path className="la-save-plus__fx-bit-b" d="M13.6 -2.4a1.75 2.4 0 1 0 0 4.8a1.75 2.4 0 1 0 0-4.8z" />
        <path className="la-save-plus__fx-bit-c" d="M9.1 -1.3L10.6 -2.5V2.5" />
      </g>
      <g className="la-save-plus__disk">
        <path d="M12.5 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10.2a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V12" />
        <path d="M16 13H8a1 1 0 0 0-1 1v7" />
        <path d="M7 3v4a1 1 0 0 0 1 1h7" />
        <g clipPath={`url(#${id}-level)`}>
          <path className="la-save-plus__fx-ink" mask={`url(#${id}-badge)`} fill="currentColor" stroke="none" fillRule="evenodd" d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8 13h8a1 1 0 0 1 1 1v7H7v-7a1 1 0 0 1 1-1zM7 3h8.5v5H8a1 1 0 0 1-1-1z" />
        </g>
      </g>
      <g className="la-save-plus__plus">
        <path d="M19 22v-6" />
        <path d="M22 19h-6" />
      </g>
      <path className="la-save-plus__fx-button" fill="currentColor" stroke="none" fillRule="evenodd" d="M19 14.4a4.6 4.6 0 1 0 0 9.2a4.6 4.6 0 1 0 0-9.2zM18.2 16.4h1.6v1.8h1.8v1.6h-1.8v1.8h-1.6v-1.8h-1.8v-1.6h1.8z" />
    </svg>
  )
}

export default SavePlusIcon
