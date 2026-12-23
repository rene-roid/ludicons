import { type SVGProps, useId } from 'react'

export interface BookAudioIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The book stays shut and its cover tells the story, dipping under every knock (shared by the closed books).
// Audiobook: it starts to play, the three level bars jumping with the voice while the progress runs along the pages
// underneath.
const css = `
.la-book-audio .la-book-audio__fx-bar1, .la-book-audio .la-book-audio__fx-bar2, .la-book-audio .la-book-audio__fx-bar3, .la-book-audio .la-book-audio__fx-bar { opacity: 0; }
.la-book-audio:hover .la-book-audio__rest, .la-book-audio.la-on .la-book-audio__rest { animation: la-book-audio-rest 1.2s both; }
.la-book-audio:hover .la-book-audio__fx-bar1, .la-book-audio.la-on .la-book-audio__fx-bar1 { animation: la-book-audio-bar1 1.2s both; }
.la-book-audio:hover .la-book-audio__fx-bar2, .la-book-audio.la-on .la-book-audio__fx-bar2 { animation: la-book-audio-bar2 1.2s both; }
.la-book-audio:hover .la-book-audio__fx-bar3, .la-book-audio.la-on .la-book-audio__fx-bar3 { animation: la-book-audio-bar3 1.2s both; }
.la-book-audio:hover .la-book-audio__fx-bar, .la-book-audio.la-on .la-book-audio__fx-bar { animation: la-book-audio-bar 1.2s both; }
@keyframes la-book-audio-rest {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.67% { opacity: 0; animation-timing-function: steps(1, end); }
  96.67%, 100% { opacity: 1; }
}
@keyframes la-book-audio-bar1 {
  0% { opacity: 0; stroke-dasharray: 3 30; stroke-dashoffset: -4.5; animation-timing-function: steps(1, end); }
  1.67% { opacity: 1; stroke-dasharray: 3 30; stroke-dashoffset: -4.5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.83% { opacity: 1; stroke-dasharray: 8 30; stroke-dashoffset: -2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.67% { opacity: 1; stroke-dasharray: 2 30; stroke-dashoffset: -5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.33% { opacity: 1; stroke-dasharray: 7 30; stroke-dashoffset: -2.5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45% { opacity: 1; stroke-dasharray: 1 30; stroke-dashoffset: -5.5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.67% { opacity: 1; stroke-dasharray: 8 30; stroke-dashoffset: -2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.33% { opacity: 1; stroke-dasharray: 3 30; stroke-dashoffset: -4.5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { opacity: 1; stroke-dasharray: 6 30; stroke-dashoffset: -3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95% { opacity: 1; stroke-dasharray: 3 30; stroke-dashoffset: -4.5; animation-timing-function: steps(1, end); }
  96.67%, 100% { opacity: 0; stroke-dasharray: 3 30; stroke-dashoffset: -4.5; }
}
@keyframes la-book-audio-bar2 {
  0% { opacity: 0; stroke-dasharray: 3 30; stroke-dashoffset: -4.5; animation-timing-function: steps(1, end); }
  1.67% { opacity: 1; stroke-dasharray: 7 30; stroke-dashoffset: -2.5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.83% { opacity: 1; stroke-dasharray: 1 30; stroke-dashoffset: -5.5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.67% { opacity: 1; stroke-dasharray: 8 30; stroke-dashoffset: -2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.33% { opacity: 1; stroke-dasharray: 3 30; stroke-dashoffset: -4.5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45% { opacity: 1; stroke-dasharray: 9 30; stroke-dashoffset: -1.5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.67% { opacity: 1; stroke-dasharray: 2 30; stroke-dashoffset: -5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.33% { opacity: 1; stroke-dasharray: 8 30; stroke-dashoffset: -2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { opacity: 1; stroke-dasharray: 3 30; stroke-dashoffset: -4.5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95% { opacity: 1; stroke-dasharray: 7 30; stroke-dashoffset: -2.5; animation-timing-function: steps(1, end); }
  96.67%, 100% { opacity: 0; stroke-dasharray: 7 30; stroke-dashoffset: -2.5; }
}
@keyframes la-book-audio-bar3 {
  0% { opacity: 0; stroke-dasharray: 3 30; stroke-dashoffset: -4.5; animation-timing-function: steps(1, end); }
  1.67% { opacity: 1; stroke-dasharray: 3 30; stroke-dashoffset: -4.5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.83% { opacity: 1; stroke-dasharray: 6 30; stroke-dashoffset: -3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.67% { opacity: 1; stroke-dasharray: 1 30; stroke-dashoffset: -5.5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.33% { opacity: 1; stroke-dasharray: 8 30; stroke-dashoffset: -2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45% { opacity: 1; stroke-dasharray: 3 30; stroke-dashoffset: -4.5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.67% { opacity: 1; stroke-dasharray: 7 30; stroke-dashoffset: -2.5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.33% { opacity: 1; stroke-dasharray: 1 30; stroke-dashoffset: -5.5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { opacity: 1; stroke-dasharray: 7 30; stroke-dashoffset: -2.5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95% { opacity: 1; stroke-dasharray: 3 30; stroke-dashoffset: -4.5; animation-timing-function: steps(1, end); }
  96.67%, 100% { opacity: 0; stroke-dasharray: 3 30; stroke-dashoffset: -4.5; }
}
@keyframes la-book-audio-bar {
  0% { opacity: 0; transform: translateX(-16px); animation-timing-function: steps(1, end); }
  3.33% { opacity: 1; transform: translateX(-16px); animation-timing-function: linear; }
  75%, 80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  95% { opacity: 1; transform: translateX(16px); animation-timing-function: steps(1, end); }
  95.42%, 100% { opacity: 0; transform: translateX(16px); }
}
@media (prefers-reduced-motion: reduce) { .la-book-audio .la-book-audio__rest, .la-book-audio .la-book-audio__fx-bar1, .la-book-audio .la-book-audio__fx-bar2, .la-book-audio .la-book-audio__fx-bar3, .la-book-audio .la-book-audio__fx-bar { animation: none !important; } }
`

export function BookAudioIcon({ size = 24, animate, className, ...props }: BookAudioIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const pagesId = `la-book-audio-pages-${uid}`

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
      className={`la-book-audio${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={pagesId}>
          <path d="M20 17H6.5a2.5 2.5 0 0 0 0 5H20z" />
        </clipPath>
      </defs>
      <g className="la-book-audio__rest">
        <path d="M12 6v7" />
        <path d="M16 8v3" />
        <path d="M8 8v3" />
      </g>
      <path className="la-book-audio__fx-bar1" d="M8 3.5v12" />
      <path className="la-book-audio__fx-bar2" d="M12 3.5v12" />
      <path className="la-book-audio__fx-bar3" d="M16 3.5v12" />
      <g clipPath={`url(#${pagesId})`}>
        <path className="la-book-audio__fx-bar" fill="currentColor" stroke="none" d="M4 17h16v5H4z" />
      </g>
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
    </svg>
  )
}

export default BookAudioIcon
