import { useId, type SVGProps } from 'react'

export interface PopcornIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fresh popcorn: the heap drops out of sight into the bucket, then three fluffy kernels burst high out over the rim, one after
// another, left, right and centre, and each one becomes its part of the heap where it lands. The bucket kicks at each pop.
const css = `
.la-popcorn { overflow: visible; }
.la-popcorn .la-popcorn__fx-kernel-1, .la-popcorn .la-popcorn__fx-kernel-2, .la-popcorn .la-popcorn__fx-kernel-3, .la-popcorn .la-popcorn__fx-heap-l, .la-popcorn .la-popcorn__fx-heap-r, .la-popcorn .la-popcorn__fx-heap-c { opacity: 0; }
.la-popcorn .la-popcorn__fx-kernel-1, .la-popcorn .la-popcorn__fx-kernel-2, .la-popcorn .la-popcorn__fx-kernel-3 { transform-box: view-box; transform-origin: 0 0; }
.la-popcorn:hover .la-popcorn__bucket, .la-popcorn.la-on .la-popcorn__bucket { animation: la-popcorn-bucket 1.15s both; }
.la-popcorn:hover .la-popcorn__heap, .la-popcorn.la-on .la-popcorn__heap { animation: la-popcorn-heap 1.15s both; }
.la-popcorn:hover .la-popcorn__fx-kernel-1, .la-popcorn.la-on .la-popcorn__fx-kernel-1 { animation: la-popcorn-fx-kernel-1 1.15s both; }
.la-popcorn:hover .la-popcorn__fx-kernel-2, .la-popcorn.la-on .la-popcorn__fx-kernel-2 { animation: la-popcorn-fx-kernel-2 1.15s both; }
.la-popcorn:hover .la-popcorn__fx-kernel-3, .la-popcorn.la-on .la-popcorn__fx-kernel-3 { animation: la-popcorn-fx-kernel-3 1.15s both; }
.la-popcorn:hover .la-popcorn__fx-heap-l, .la-popcorn.la-on .la-popcorn__fx-heap-l { animation: la-popcorn-fx-heap-l 1.15s both; }
.la-popcorn:hover .la-popcorn__fx-heap-r, .la-popcorn.la-on .la-popcorn__fx-heap-r { animation: la-popcorn-fx-heap-r 1.15s both; }
.la-popcorn:hover .la-popcorn__fx-heap-c, .la-popcorn.la-on .la-popcorn__fx-heap-c { animation: la-popcorn-fx-heap-c 1.15s both; }
@keyframes la-popcorn-bucket {
  0% { transform: none; animation-timing-function: linear; }
  14% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  27% { transform: none; animation-timing-function: linear; }
  34% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  47% { transform: none; animation-timing-function: linear; }
  54% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  67% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-popcorn-heap {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13% { opacity: 1; transform: translateY(7.5px); animation-timing-function: steps(1, end); }
  13.1% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  82% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 1; transform: none; }
}
@keyframes la-popcorn-fx-kernel-1 {
  0% { opacity: 0; transform: translate(12px, 10.5px); animation-timing-function: steps(1, end); }
  15% { opacity: 1; transform: translate(12px, 10.5px); animation-timing-function: linear; }
  17.88% { opacity: 1; transform: translate(11.43px, 5.94px) rotate(-18.75deg); animation-timing-function: linear; }
  20.75% { opacity: 1; transform: translate(10.85px, 2.5px) rotate(-37.5deg); animation-timing-function: linear; }
  23.63% { opacity: 1; transform: translate(10.28px, 0.18px) rotate(-56.25deg); animation-timing-function: linear; }
  26.5% { opacity: 1; transform: translate(9.7px, -1.02px) rotate(-75deg); animation-timing-function: linear; }
  29.38% { opacity: 1; transform: translate(9.13px, -1.1px) rotate(-93.75deg); animation-timing-function: linear; }
  32.25% { opacity: 1; transform: translate(8.55px, -0.05px) rotate(-112.5deg); animation-timing-function: linear; }
  35.13% { opacity: 1; transform: translate(7.98px, 2.11px) rotate(-131.25deg); animation-timing-function: linear; }
  38% { opacity: 1; transform: translate(7.4px, 5.4px) rotate(-150deg); animation-timing-function: steps(1, end); }
  38.1% { opacity: 0; transform: translate(7.4px, 5.4px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(7.4px, 5.4px); }
}
@keyframes la-popcorn-fx-kernel-2 {
  0% { opacity: 0; transform: translate(12px, 10.5px); animation-timing-function: steps(1, end); }
  35% { opacity: 1; transform: translate(12px, 10.5px); animation-timing-function: linear; }
  37.88% { opacity: 1; transform: translate(12.57px, 5.94px) rotate(18.75deg); animation-timing-function: linear; }
  40.75% { opacity: 1; transform: translate(13.15px, 2.5px) rotate(37.5deg); animation-timing-function: linear; }
  43.63% { opacity: 1; transform: translate(13.73px, 0.18px) rotate(56.25deg); animation-timing-function: linear; }
  46.5% { opacity: 1; transform: translate(14.3px, -1.02px) rotate(75deg); animation-timing-function: linear; }
  49.38% { opacity: 1; transform: translate(14.88px, -1.1px) rotate(93.75deg); animation-timing-function: linear; }
  52.25% { opacity: 1; transform: translate(15.45px, -0.05px) rotate(112.5deg); animation-timing-function: linear; }
  55.13% { opacity: 1; transform: translate(16.03px, 2.11px) rotate(131.25deg); animation-timing-function: linear; }
  58% { opacity: 1; transform: translate(16.6px, 5.4px) rotate(150deg); animation-timing-function: steps(1, end); }
  58.1% { opacity: 0; transform: translate(16.6px, 5.4px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(16.6px, 5.4px); }
}
@keyframes la-popcorn-fx-kernel-3 {
  0% { opacity: 0; transform: translate(12px, 10.5px); animation-timing-function: steps(1, end); }
  55% { opacity: 1; transform: translate(12px, 10.5px); animation-timing-function: linear; }
  58% { opacity: 1; transform: translate(12px, 5.69px) rotate(12.5deg); animation-timing-function: linear; }
  61% { opacity: 1; transform: translate(12px, 2.04px) rotate(25deg); animation-timing-function: linear; }
  64% { opacity: 1; transform: translate(12px, -0.45px) rotate(37.5deg); animation-timing-function: linear; }
  67% { opacity: 1; transform: translate(12px, -1.77px) rotate(50deg); animation-timing-function: linear; }
  70% { opacity: 1; transform: translate(12px, -1.92px) rotate(62.5deg); animation-timing-function: linear; }
  73% { opacity: 1; transform: translate(12px, -0.91px) rotate(75deg); animation-timing-function: linear; }
  76% { opacity: 1; transform: translate(12px, 1.26px) rotate(87.5deg); animation-timing-function: linear; }
  79% { opacity: 1; transform: translate(12px, 4.6px) rotate(100deg); animation-timing-function: steps(1, end); }
  79.1% { opacity: 0; transform: translate(12px, 4.6px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(12px, 4.6px); }
}
@keyframes la-popcorn-fx-heap-l {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  38% { opacity: 1; animation-timing-function: steps(1, end); }
  82% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-popcorn-fx-heap-r {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  58% { opacity: 1; animation-timing-function: steps(1, end); }
  82% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-popcorn-fx-heap-c {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  79% { opacity: 1; animation-timing-function: steps(1, end); }
  82% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-popcorn .la-popcorn__bucket, .la-popcorn .la-popcorn__heap, .la-popcorn .la-popcorn__fx-kernel-1, .la-popcorn .la-popcorn__fx-kernel-2, .la-popcorn .la-popcorn__fx-kernel-3, .la-popcorn .la-popcorn__fx-heap-l, .la-popcorn .la-popcorn__fx-heap-r, .la-popcorn .la-popcorn__fx-heap-c { animation: none !important; } }
`

export function PopcornIcon({ size = 24, animate, className, ...props }: PopcornIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-popcorn${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`popcorn-above-${id}`}>
          <rect x="-2" y="-8" width="28" height="16" />
        </clipPath>
      </defs>
      <g clipPath={`url(#popcorn-above-${id})`}>
        <path className="la-popcorn__heap" d="M18 8a2 2 0 0 0 0-4 2 2 0 0 0-4 0 2 2 0 0 0-4 0 2 2 0 0 0-4 0 2 2 0 0 0 0 4" />
        <path className="la-popcorn__fx-heap-l" d="M10 4a2 2 0 0 0-4 0 2 2 0 0 0 0 4" />
        <path className="la-popcorn__fx-heap-r" d="M18 8a2 2 0 0 0 0-4 2 2 0 0 0-4 0" />
        <path className="la-popcorn__fx-heap-c" d="M14 4a2 2 0 0 0-4 0" />
        <path className="la-popcorn__fx-kernel-1" fill="currentColor" strokeWidth={0.6} d="M-2.7 .1a1.5 1.5 0 0 1 1.2-1.6a1.6 1.6 0 0 1 3-.1a1.5 1.5 0 0 1 .9 2.8a1.5 1.5 0 0 1-2.3 1.3a1.5 1.5 0 0 1-2.4-.9a1.5 1.5 0 0 1-.4-1.5z" />
        <path className="la-popcorn__fx-kernel-2" fill="currentColor" strokeWidth={0.6} d="M-2.7 .1a1.5 1.5 0 0 1 1.2-1.6a1.6 1.6 0 0 1 3-.1a1.5 1.5 0 0 1 .9 2.8a1.5 1.5 0 0 1-2.3 1.3a1.5 1.5 0 0 1-2.4-.9a1.5 1.5 0 0 1-.4-1.5z" />
        <path className="la-popcorn__fx-kernel-3" fill="currentColor" strokeWidth={0.6} d="M-2.7 .1a1.5 1.5 0 0 1 1.2-1.6a1.6 1.6 0 0 1 3-.1a1.5 1.5 0 0 1 .9 2.8a1.5 1.5 0 0 1-2.3 1.3a1.5 1.5 0 0 1-2.4-.9a1.5 1.5 0 0 1-.4-1.5z" />
      </g>
      <g className="la-popcorn__bucket">
        <path d="M10 22 9 8" />
        <path d="m14 22 1-14" />
        <path d="M20 8c.5 0 .9.4.8 1l-2.6 12c-.1.5-.7 1-1.2 1H7c-.6 0-1.1-.4-1.2-1L3.2 9c-.1-.6.3-1 .8-1Z" />
      </g>
    </svg>
  )
}

export default PopcornIcon
