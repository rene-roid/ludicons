import { type SVGProps, useId } from 'react'

export interface BedSingleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Off to sleep: somebody pulls the blanket up, solid, over the whole bed, and their head drops onto the pillow; the
// head sinks and rises with slow breaths, and with each one a big Z floats up out of the corner. Then the blanket is
// thrown back and they are up and gone.
const css = `
.la-bed-single .la-bed-single__fx-who, .la-bed-single .la-bed-single__fx-cover, .la-bed-single .la-bed-single__fx-z-a, .la-bed-single .la-bed-single__fx-z-b { opacity: 0; }
.la-bed-single { overflow: visible; }
.la-bed-single .la-bed-single__fx-cover { transform-box: view-box; transform-origin: 12px 18px; }
.la-bed-single .la-bed-single__fx-z-a, .la-bed-single .la-bed-single__fx-z-b { transform-box: fill-box; transform-origin: center; }
.la-bed-single:hover .la-bed-single__fx-who, .la-bed-single.la-on .la-bed-single__fx-who { animation: la-bed-single-show-who 1.35s both; }
.la-bed-single:hover .la-bed-single__fx-cover, .la-bed-single.la-on .la-bed-single__fx-cover { animation: la-bed-single-show-cover 1.35s both; }
.la-bed-single:hover .la-bed-single__fx-z-a, .la-bed-single.la-on .la-bed-single__fx-z-a { animation: la-bed-single-show-z-a 1.35s both; }
.la-bed-single:hover .la-bed-single__fx-z-b, .la-bed-single.la-on .la-bed-single__fx-z-b { animation: la-bed-single-show-z-b 1.35s both; }
@keyframes la-bed-single-show-who {
  0% { opacity: 0; transform: translateY(5px); animation-timing-function: steps(1, end); }
  6.67% { opacity: 1; transform: translateY(5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.26% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.81% { opacity: 1; transform: translateY(.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50.37% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.93% { opacity: 1; transform: translateY(.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78.52% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87.41% { opacity: 1; transform: translateY(5px); animation-timing-function: steps(1, end); }
  87.48%, 100% { opacity: 0; transform: translateY(5px); }
}
@keyframes la-bed-single-show-cover {
  0% { opacity: 0; transform: scaleY(.02); animation-timing-function: steps(1, end); }
  1.48% { opacity: 1; transform: scaleY(.02); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.3%, 80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33% { opacity: 1; transform: scaleY(.02); animation-timing-function: steps(1, end); }
  93.41%, 100% { opacity: 0; transform: scaleY(.02); }
}
@keyframes la-bed-single-show-z-a {
  0% { opacity: 0; transform: translate(0, 3px) scale(.4); animation-timing-function: steps(1, end); }
  21.48% { opacity: 1; transform: translate(0, 3px) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.11% { opacity: 1; transform: none; animation-timing-function: linear; }
  45.93% { opacity: 1; transform: translate(.5px, -4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51.85% { opacity: 1; transform: translate(.6px, -6px) scale(.2); animation-timing-function: steps(1, end); }
  51.93%, 100% { opacity: 0; transform: translate(.6px, -6px) scale(.2); }
}
@keyframes la-bed-single-show-z-b {
  0% { opacity: 0; transform: translate(0, 3px) scale(.4); animation-timing-function: steps(1, end); }
  51.85% { opacity: 1; transform: translate(0, 3px) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.48% { opacity: 1; transform: none; animation-timing-function: linear; }
  76.3% { opacity: 1; transform: translate(.5px, -4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82.22% { opacity: 1; transform: translate(.6px, -6px) scale(.2); animation-timing-function: steps(1, end); }
  82.3%, 100% { opacity: 0; transform: translate(.6px, -6px) scale(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-bed-single .la-bed-single__fx-who, .la-bed-single .la-bed-single__fx-cover, .la-bed-single .la-bed-single__fx-z-a, .la-bed-single .la-bed-single__fx-z-b { animation: none !important; } }
`

export function BedSingleIcon({ size = 24, animate, className, ...props }: BedSingleIconProps) {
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
      className={`la-bed-single${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-bed-single-above-${uid}`}><path d="M-6-6h36V9.5H-6z" /></clipPath>
      </defs>
      <path d="M3 20v-8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v8" />
      <path d="M5 10V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4" />
      <path d="M3 18h18" />
      <path className="la-bed-single__fx-cover" fill="currentColor" stroke="none" d="M5 10h14a2 2 0 0 1 2 2v6H3v-6a2 2 0 0 1 2-2z" />
      <g clipPath={`url(#la-bed-single-above-${uid})`}><circle className="la-bed-single__fx-who" fill="currentColor" stroke="none" cx="12" cy="8.9" r="2.9" /></g>
      <path className="la-bed-single__fx-z-a" strokeWidth={1.9} d="M21 1.8h3.6L21 5.6h3.6" />
      <path className="la-bed-single__fx-z-b" strokeWidth={1.9} d="M21 1.8h3.6L21 5.6h3.6" />
    </svg>
  )
}

export default BedSingleIcon
