import { type SVGProps, useId } from 'react'

export interface TagIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Labelled: colour spreads from the hole of the tag until it is solid, two lines of text are written across it
// in white, and then the colour clears from the hole outwards.
const css = `
.la-tag .la-tag__fx-ink { opacity: 0; }
.la-tag .la-tag__fx-ink-from, .la-tag .la-tag__fx-ink-gone { transform-box: view-box; transform-origin: 7.5px 7.5px; }
.la-tag:hover .la-tag__hole, .la-tag.la-on .la-tag__hole { animation: la-tag-hole 1s both; }
.la-tag:hover .la-tag__fx-ink, .la-tag.la-on .la-tag__fx-ink { animation: la-tag-ink 1s both; }
.la-tag:hover .la-tag__fx-ink-from, .la-tag.la-on .la-tag__fx-ink-from { animation: la-tag-from 1s both; }
.la-tag:hover .la-tag__fx-ink-gone, .la-tag.la-on .la-tag__fx-ink-gone { animation: la-tag-gone 1s both; }
.la-tag:hover .la-tag__fx-ink-one, .la-tag.la-on .la-tag__fx-ink-one { animation: la-tag-one 1s both; }
.la-tag:hover .la-tag__fx-ink-two, .la-tag.la-on .la-tag__fx-ink-two { animation: la-tag-two 1s both; }
@keyframes la-tag-hole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  9% { opacity: 0; animation-timing-function: steps(1, end); }
  76%, 100% { opacity: 1; }
}
@keyframes la-tag-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2% { opacity: 1; animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 0; }
}
@keyframes la-tag-from {
  0%, 2% { transform: scale(0.02); animation-timing-function: cubic-bezier(.5, .1, .5, 1); }
  32%, 100% { transform: none; }
}
@keyframes la-tag-gone {
  0%, 73% { transform: scale(0); animation-timing-function: cubic-bezier(.5, .1, .6, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-tag-one {
  0% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: .9; animation-timing-function: steps(1, end); }
  30% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: .9; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-tag-two {
  0% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: .9; animation-timing-function: steps(1, end); }
  42% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: .9; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-tag .la-tag__hole, .la-tag .la-tag__fx-ink, .la-tag .la-tag__fx-ink-from, .la-tag .la-tag__fx-ink-gone, .la-tag .la-tag__fx-ink-one, .la-tag .la-tag__fx-ink-two { animation: none !important; } }
`

export function TagIcon({ size = 24, animate, className, ...props }: TagIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const inkId = `la-tag-ink-${uid}`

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
      className={`la-tag${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={inkId}>
          <circle className="la-tag__fx-ink-from" cx="7.5" cy="7.5" r="16" fill="#fff" stroke="none" />
          <circle className="la-tag__fx-ink-gone" cx="7.5" cy="7.5" r="16" fill="#000" stroke="none" />
          <circle cx="7.5" cy="7.5" r="1.7" fill="#000" stroke="none" />
          <path className="la-tag__fx-ink-one" pathLength={1} d="m12.3 9.7 5 5" stroke="#000" />
          <path className="la-tag__fx-ink-two" pathLength={1} d="m9.7 12.3 3.7 3.7" stroke="#000" />
        </mask>
      </defs>
      <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
      <circle className="la-tag__hole" cx="7.5" cy="7.5" r=".5" fill="currentColor" />
      <g className="la-tag__fx-ink" mask={`url(#${inkId})`}>
        <path className="la-tag__fx-ink-in" fill="currentColor" stroke="none" d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
      </g>
    </svg>
  )
}

export default TagIcon
