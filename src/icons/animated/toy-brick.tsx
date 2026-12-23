import type { SVGProps } from 'react'

export interface ToyBrickIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Building time: a small brick drops and clicks onto the left stud, a second one clicks onto the right, the big brick gives a
// little under each, and then they are pulled off again, ready for the next build.
const css = `
.la-toy-brick { overflow: visible; }
.la-toy-brick .la-toy-brick__fx-brick-1, .la-toy-brick .la-toy-brick__fx-brick-2 { opacity: 0; }
.la-toy-brick:hover .la-toy-brick__brick, .la-toy-brick.la-on .la-toy-brick__brick { animation: la-toy-brick-brick 1.2s both; }
.la-toy-brick:hover .la-toy-brick__fx-brick-1, .la-toy-brick.la-on .la-toy-brick__fx-brick-1 { animation: la-toy-brick-fx-brick-1 1.2s both; }
.la-toy-brick:hover .la-toy-brick__fx-brick-2, .la-toy-brick.la-on .la-toy-brick__fx-brick-2 { animation: la-toy-brick-fx-brick-2 1.2s both; }
@keyframes la-toy-brick-brick {
  0%, 18% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29%, 42% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53%, 100% { transform: none; }
}
@keyframes la-toy-brick-fx-brick-1 {
  0% { opacity: 0; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  4% { opacity: 1; transform: translateY(-12px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  18% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21% { opacity: 1; transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29%, 42% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45% { opacity: 1; transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53%, 74% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  88% { opacity: 1; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  88.1%, 100% { opacity: 0; transform: translateY(-12px); }
}
@keyframes la-toy-brick-fx-brick-2 {
  0% { opacity: 0; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  28% { opacity: 1; transform: translateY(-12px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  42% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45% { opacity: 1; transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53%, 78% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  92% { opacity: 1; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  92.1%, 100% { opacity: 0; transform: translateY(-12px); }
}
@media (prefers-reduced-motion: reduce) { .la-toy-brick .la-toy-brick__brick, .la-toy-brick .la-toy-brick__fx-brick-1, .la-toy-brick .la-toy-brick__fx-brick-2 { animation: none !important; } }
`

export function ToyBrickIcon({ size = 24, animate, className, ...props }: ToyBrickIconProps) {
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
      className={`la-toy-brick${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-toy-brick__brick">
        <rect width="18" height="12" x="3" y="8" rx="1" />
        <path d="M10 8V5c0-.6-.4-1-1-1H6a1 1 0 0 0-1 1v3" />
        <path d="M19 8V5c0-.6-.4-1-1-1h-3a1 1 0 0 0-1 1v3" />
      </g>
      {/* the small bricks that click on over the studs */}
      <path className="la-toy-brick__fx-brick-1" fill="currentColor" strokeWidth={1} d="M4 2.7h7v4.8h-7zM6 .7h3v2h-3z" />
      <path className="la-toy-brick__fx-brick-2" fill="currentColor" strokeWidth={1} d="M13 2.7h7v4.8h-7zM15 .7h3v2h-3z" />
    </svg>
  )
}

export default ToyBrickIcon
