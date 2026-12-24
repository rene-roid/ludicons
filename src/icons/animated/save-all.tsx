import { type SVGProps, useId } from 'react'

export interface SaveAllIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Save all: a 1 and a 0 drop into the front floppy and fill it solid, it is slipped to the back and the empty one
// takes its place, and that one is filled too; then the ink runs out of both.
const css = `
.la-save-all { overflow: visible; }
.la-save-all__fx-bit-a, .la-save-all__fx-bit-b { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-save-all__fx-ink { opacity: 0; }
.la-save-all__fx-back { opacity: 0; }
.la-save-all:hover .la-save-all__fx-bit-a, .la-save-all.la-on .la-save-all__fx-bit-a { animation: la-save-all-bit-a 1.25s both; }
.la-save-all:hover .la-save-all__fx-bit-b, .la-save-all.la-on .la-save-all__fx-bit-b { animation: la-save-all-bit-b 1.25s both; }
.la-save-all:hover .la-save-all__level, .la-save-all.la-on .la-save-all__level { animation: la-save-all-level 1.25s both; }
.la-save-all:hover .la-save-all__fx-ink, .la-save-all.la-on .la-save-all__fx-ink { animation: la-save-all-ink 1.25s both; }
.la-save-all:hover .la-save-all__fx-back, .la-save-all.la-on .la-save-all__fx-back { animation: la-save-all-back 1.25s both; }
.la-save-all:hover .la-save-all__disk, .la-save-all.la-on .la-save-all__disk { animation: la-save-all-disk 1.25s both; }
@keyframes la-save-all-bit-a {
  0% { opacity: 0; transform: translateY(-5px) scale(.3); animation-timing-function: steps(1, end); }
  1.6% { opacity: 1; transform: translateY(-5px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  7.2% { opacity: 1; transform: translateY(-5px) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20.8% { opacity: 1; transform: translateY(6px) scale(1); animation-timing-function: steps(1, end); }
  20.88% { opacity: 0; transform: translateY(-5px) scale(.3); animation-timing-function: steps(1, end); }
  40% { opacity: 1; transform: translateY(-5px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.6% { opacity: 1; transform: translateY(-5px) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  59.2% { opacity: 1; transform: translateY(6px) scale(1); animation-timing-function: steps(1, end); }
  59.28%, 100% { opacity: 0; transform: translateY(6px) scale(1); }
}
@keyframes la-save-all-bit-b {
  0% { opacity: 0; transform: translateY(-5px) scale(.3); animation-timing-function: steps(1, end); }
  10.4% { opacity: 1; transform: translateY(-5px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16% { opacity: 1; transform: translateY(-5px) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  29.6% { opacity: 1; transform: translateY(6px) scale(1); animation-timing-function: steps(1, end); }
  29.68% { opacity: 0; transform: translateY(-5px) scale(.3); animation-timing-function: steps(1, end); }
  48.8% { opacity: 1; transform: translateY(-5px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.4% { opacity: 1; transform: translateY(-5px) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68% { opacity: 1; transform: translateY(6px) scale(1); animation-timing-function: steps(1, end); }
  68.08%, 100% { opacity: 0; transform: translateY(6px) scale(1); }
}
@keyframes la-save-all-level {
  0% { transform: none; animation-timing-function: steps(1, end); }
  17.6% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { transform: translate(0px, -12px); }
  26.4% { transform: translate(0px, -12px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.8% { transform: translate(0px, -21px); animation-timing-function: steps(1, end); }
  35.2% { transform: none; animation-timing-function: steps(1, end); }
  56% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62.4% { transform: translate(0px, -12px); }
  64.8% { transform: translate(0px, -12px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71.2% { transform: translate(0px, -21px); }
  80% { transform: translate(0px, -21px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-save-all-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17.6% { opacity: 1; animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 0; }
}
@keyframes la-save-all-back {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  35.2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.4% { opacity: 1; transform: translate(-4px, 4px); }
  80% { opacity: 1; transform: translate(-4px, 4px); animation-timing-function: steps(1, end); }
  88%, 100% { opacity: 0; transform: translate(-4px, 4px); }
}
@keyframes la-save-all-disk {
  0%, 71.2% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  75.2% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.6%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-save-all .la-save-all__fx-bit-a, .la-save-all .la-save-all__fx-bit-b, .la-save-all .la-save-all__level, .la-save-all .la-save-all__fx-ink, .la-save-all .la-save-all__fx-back, .la-save-all .la-save-all__disk { animation: none !important; } }
`

export function SaveAllIcon({ size = 24, animate, className, ...props }: SaveAllIconProps) {
  const id = `la-save-all-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-save-all${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-above`}><rect x="0" y="-24" width="24" height="24.6" /></clipPath>
        <clipPath id={`${id}-level`}><rect className="la-save-all__level" x="0" y="22" width="24" height="40" /></clipPath>
        <mask id={`${id}-behind`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path d="M8 18a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9.172a2 2 0 0 1 1.414.586l2.828 2.828A2 2 0 0 1 22 6.828V16a2 2 0 0 1-2.01 2z" fill="#000" stroke="#000" strokeWidth={4} />
        </mask>
      </defs>
      <g clipPath={`url(#${id}-above)`}>
        <path className="la-save-all__fx-bit-a" d="M10.3 -2.3L11.8 -3.5V1.5" />
        <path className="la-save-all__fx-bit-b" d="M16 -3.4a1.75 2.4 0 1 0 0 4.8a1.75 2.4 0 1 0 0-4.8z" />
      </g>
      <g mask={`url(#${id}-behind)`}>
        <path className="la-save-all__fx-back" fill="currentColor" d="M8 18a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9.172a2 2 0 0 1 1.414.586l2.828 2.828A2 2 0 0 1 22 6.828V16a2 2 0 0 1-2.01 2z" />
      </g>
      <path d="M18 22H4a2 2 0 0 1-2-2V6" />
      <g className="la-save-all__disk">
        <path d="M10 2v3a1 1 0 0 0 1 1h5" />
        <path d="M18 18v-6a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6" />
        <path d="M8 18a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9.172a2 2 0 0 1 1.414.586l2.828 2.828A2 2 0 0 1 22 6.828V16a2 2 0 0 1-2.01 2z" />
        <g clipPath={`url(#${id}-level)`}>
          <path className="la-save-all__fx-ink" fill="currentColor" stroke="none" fillRule="evenodd" d="M8 18a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9.172a2 2 0 0 1 1.414.586l2.828 2.828A2 2 0 0 1 22 6.828V16a2 2 0 0 1-2.01 2zM11 11h6a1 1 0 0 1 1 1v6h-8v-6a1 1 0 0 1 1-1zM10 2h6.4v4H11a1 1 0 0 1-1-1z" />
        </g>
      </g>
    </svg>
  )
}

export default SaveAllIcon
