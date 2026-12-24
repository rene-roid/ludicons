import { type SVGProps, useId } from 'react'

export interface SavePenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Saving, shared by the save-* disks: a 1, a 0 and a 1 drop into the top of the floppy and each fills it by a third
// until it is solid. Meanwhile the pen comes over, signs the label with a quick scrawl, lifts off to look at it and
// goes back to its corner; then the ink runs out.
const css = `
.la-save-pen { overflow: visible; }
.la-save-pen__fx-bit-a, .la-save-pen__fx-bit-b, .la-save-pen__fx-bit-c { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-save-pen__fx-ink { opacity: 0; }
.la-save-pen__fx-whole, .la-save-pen__fx-name { opacity: 0; }
.la-save-pen:hover .la-save-pen__fx-bit-a, .la-save-pen.la-on .la-save-pen__fx-bit-a { animation: la-save-pen-bit-a 1.23s both; }
.la-save-pen:hover .la-save-pen__fx-bit-b, .la-save-pen.la-on .la-save-pen__fx-bit-b { animation: la-save-pen-bit-b 1.23s both; }
.la-save-pen:hover .la-save-pen__fx-bit-c, .la-save-pen.la-on .la-save-pen__fx-bit-c { animation: la-save-pen-bit-c 1.23s both; }
.la-save-pen:hover .la-save-pen__level, .la-save-pen.la-on .la-save-pen__level { animation: la-save-pen-level 1.23s both; }
.la-save-pen:hover .la-save-pen__fx-ink, .la-save-pen.la-on .la-save-pen__fx-ink { animation: la-save-pen-ink 1.23s both; }
.la-save-pen:hover .la-save-pen__pen, .la-save-pen.la-on .la-save-pen__pen { animation: la-save-pen-pen 1.23s both; }
.la-save-pen:hover .la-save-pen__cut, .la-save-pen.la-on .la-save-pen__cut { animation: la-save-pen-cut 1.23s both; }
.la-save-pen:hover .la-save-pen__fx-whole, .la-save-pen.la-on .la-save-pen__fx-whole { animation: la-save-pen-whole 1.23s both; }
.la-save-pen:hover .la-save-pen__fx-name, .la-save-pen.la-on .la-save-pen__fx-name { animation: la-save-pen-name 1.23s both; }
@keyframes la-save-pen-bit-a {
  0% { opacity: 0; transform: translateY(-5px) scale(.3); animation-timing-function: steps(1, end); }
  1.63% { opacity: 1; transform: translateY(-5px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  7.32% { opacity: 1; transform: translateY(-5px) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  21.14% { opacity: 1; transform: translateY(6px) scale(1); animation-timing-function: steps(1, end); }
  21.22%, 100% { opacity: 0; transform: translateY(6px) scale(1); }
}
@keyframes la-save-pen-bit-b {
  0% { opacity: 0; transform: translateY(-5px) scale(.3); animation-timing-function: steps(1, end); }
  12.2% { opacity: 1; transform: translateY(-5px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.89% { opacity: 1; transform: translateY(-5px) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  31.71% { opacity: 1; transform: translateY(6px) scale(1); animation-timing-function: steps(1, end); }
  31.79%, 100% { opacity: 0; transform: translateY(6px) scale(1); }
}
@keyframes la-save-pen-bit-c {
  0% { opacity: 0; transform: translateY(-5px) scale(.3); animation-timing-function: steps(1, end); }
  22.76% { opacity: 1; transform: translateY(-5px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.46% { opacity: 1; transform: translateY(-5px) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  42.28% { opacity: 1; transform: translateY(6px) scale(1); animation-timing-function: steps(1, end); }
  42.36%, 100% { opacity: 0; transform: translateY(6px) scale(1); }
}
@keyframes la-save-pen-level {
  0% { transform: none; animation-timing-function: steps(1, end); }
  17.89% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.2% { transform: translate(0px, -7px); }
  28.46% { transform: translate(0px, -7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.77% { transform: translate(0px, -13px); }
  39.02% { transform: translate(0px, -13px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.34% { transform: translate(0px, -20px); }
  78.05% { transform: translate(0px, -20px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.93%, 100% { transform: none; }
}
@keyframes la-save-pen-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17.89% { opacity: 1; animation-timing-function: steps(1, end); }
  95.93%, 100% { opacity: 0; }
}
@keyframes la-save-pen-pen {
  0%, 4.88% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.39% { transform: translate(-3.8px, -5.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.15% { transform: translate(-3.6px, -3.8px); animation-timing-function: linear; }
  38.7% { transform: translate(-2.2px, -6px); animation-timing-function: linear; }
  43.25% { transform: translate(-1.5px, -4.5px); animation-timing-function: linear; }
  47.8% { transform: translate(-0.4px, -3.3px); animation-timing-function: linear; }
  52.36% { transform: translate(0.5px, -4.2px); animation-timing-function: linear; }
  56.91% { transform: translate(1.4px, -5.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.04% { transform: translate(3.2px, -9.2px); }
  74.8% { transform: translate(3.2px, -9.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.8%, 100% { transform: none; }
}
@keyframes la-save-pen-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  4.88% { opacity: 0; animation-timing-function: steps(1, end); }
  87.8%, 100% { opacity: 1; }
}
@keyframes la-save-pen-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.88% { opacity: 1; animation-timing-function: steps(1, end); }
  87.8%, 100% { opacity: 0; }
}
@keyframes la-save-pen-name {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  34.15% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: linear; }
  56.91% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
  78.05% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.99% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -1.05; animation-timing-function: steps(1, end); }
  87.07%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-save-pen .la-save-pen__fx-bit-a, .la-save-pen .la-save-pen__fx-bit-b, .la-save-pen .la-save-pen__fx-bit-c, .la-save-pen .la-save-pen__level, .la-save-pen .la-save-pen__fx-ink, .la-save-pen .la-save-pen__pen, .la-save-pen .la-save-pen__cut, .la-save-pen .la-save-pen__fx-whole, .la-save-pen .la-save-pen__fx-name { animation: none !important; } }
`

export function SavePenIcon({ size = 24, animate, className, ...props }: SavePenIconProps) {
  const id = `la-save-pen-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-save-pen${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-above`}><rect x="0" y="-24" width="24" height="25.6" /></clipPath>
        <clipPath id={`${id}-level`}><rect className="la-save-pen__level" x="0" y="22" width="24" height="40" /></clipPath>
        <mask id={`${id}-halo`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-save-pen__pen" d="M14.363 17.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 1 0-3.004-3.004z" fill="#000" stroke="#000" strokeWidth={4.6} />
        </mask>
      </defs>
      <g clipPath={`url(#${id}-above)`}>
        <path className="la-save-pen__fx-bit-a" d="M7.5 -1.3L9 -2.5V2.5" />
        <path className="la-save-pen__fx-bit-b" d="M13.6 -2.4a1.75 2.4 0 1 0 0 4.8a1.75 2.4 0 1 0 0-4.8z" />
        <path className="la-save-pen__fx-bit-c" d="M9.1 -1.3L10.6 -2.5V2.5" />
      </g>
      <g className="la-save-pen__cut">
        <path d="M13.33 13H8a1 1 0 0 0-1 1v7" />
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10.2a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4v.3" />
      </g>
      <path d="M7 3v4a1 1 0 0 0 1 1h7" />
      <g mask={`url(#${id}-halo)`}>
        <path className="la-save-pen__fx-whole" d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" />
        <g clipPath={`url(#${id}-level)`}>
          <path className="la-save-pen__fx-ink" fill="currentColor" stroke="none" fillRule="evenodd" d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8 13h8a1 1 0 0 1 1 1v7H7v-7a1 1 0 0 1 1-1zM7 3h8.5v5H8a1 1 0 0 1-1-1z" />
        </g>
        <path className="la-save-pen__fx-name" pathLength={1} strokeWidth={1.8} d="M9.6 18C10 16 10.9 15.2 11.4 16.4 11.9 17.5 11.9 18.6 12.8 18.5 13.6 18.4 13.8 16.6 14.6 16" />
      </g>
      <path className="la-save-pen__pen" d="M14.363 17.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 1 0-3.004-3.004z" />
    </svg>
  )
}

export default SavePenIcon
