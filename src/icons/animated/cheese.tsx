import { useId, type SVGProps } from 'react'

export interface CheeseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A mouse pops up from behind the cheese, pressing it down as it leans over the top; it blinks, looks along the
// cheese, sniffs it twice and ducks back down behind it.
const css = `
.la-cheese .la-cheese__fx-peek { opacity: 0; }
.la-cheese .la-cheese__inner-eyes { transform-box: fill-box; transform-origin: center; }
.la-cheese .la-cheese__fx-mouse { opacity: 0; }
.la-cheese .la-cheese__fx-ink { opacity: 0; }
.la-cheese:hover .la-cheese__fx-peek, .la-cheese.la-on .la-cheese__fx-peek { animation: la-cheese-peek 1.2s both; }
.la-cheese:hover :is(.la-cheese__cheese, .la-cheese__inner-hide), .la-cheese.la-on :is(.la-cheese__cheese, .la-cheese__inner-hide) { animation: la-cheese-press 1.2s both; }
.la-cheese:hover .la-cheese__fx-mouse, .la-cheese.la-on .la-cheese__fx-mouse { animation: la-cheese-mouse 1.2s both; }
.la-cheese:hover .la-cheese__inner-eyes, .la-cheese.la-on .la-cheese__inner-eyes { animation: la-cheese-blink 1.2s both; }
.la-cheese:hover .la-cheese__fx-ink, .la-cheese.la-on .la-cheese__fx-ink { animation: la-cheese-ink 1.2s both; }
@keyframes la-cheese-peek {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4% { opacity: 1; animation-timing-function: steps(1, end); }
  90% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-cheese-press {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { transform: translate(.9px, 1.9px); animation-timing-function: linear; }
  74% { transform: translate(.9px, 1.9px); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  90% { transform: none; }
  100% { transform: none; }
}
@keyframes la-cheese-mouse {
  0%, 4% { opacity: 1; transform: translate(5px, 9.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { opacity: 1; transform: none; animation-timing-function: linear; }
  48% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  53% { opacity: 1; transform: translate(.8px, 1.3px); animation-timing-function: ease-in-out; }
  58% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  63% { opacity: 1; transform: translate(.8px, 1.3px); animation-timing-function: ease-in-out; }
  68% { opacity: 1; transform: none; animation-timing-function: linear; }
  73% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  89% { opacity: 1; transform: translate(5px, 9.5px); }
  99.9% { opacity: 1; transform: translate(5px, 9.5px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(5px, 9.5px); }
}
@keyframes la-cheese-blink {
  0%, 32% { transform: translateX(-.4px); animation-timing-function: steps(1, end); }
  33% { transform: translateX(-.4px) scaleY(.2); animation-timing-function: steps(1, end); }
  40% { transform: translate(.6px, .5px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-cheese-ink {
  0%, 99.9% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-cheese .la-cheese__fx-peek, .la-cheese .la-cheese__cheese, .la-cheese .la-cheese__inner-hide, .la-cheese .la-cheese__fx-mouse, .la-cheese .la-cheese__inner-eyes, .la-cheese .la-cheese__fx-ink { animation: none !important; } }
`

export function CheeseIcon({ size = 24, animate, className, ...props }: CheeseIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const eyesId = `la-cheese-eyes-${uid}`
  const maskId = `la-cheese-mask-${uid}`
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
      className={`la-cheese${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-cheese__inner-hide" fill="#000" stroke="#000">
            <path d="M14.292 2.436a1.55 1.55 0 0 1 1.463-.088l.278.13A10.33 10.33 0 0 1 22 11v8a2 2 0 0 1-2 2h-1.75a.28.28 0 0 1-.265-.25 2 2 0 0 0-3.97 0 .28.28 0 0 1-.265.25H4a2 2 0 0 1-2-2v-.75a.28.28 0 0 1 .25-.265 2 2 0 0 0-.046-3.975.21.21 0 0 1-.204-.214v-2.678a2 2 0 0 1 .952-1.703l6.062-3.732a.3.3 0 0 1 .27-.002A2.5 2.5 0 0 0 13 3.5l-.002-.104a.3.3 0 0 1 .122-.24z" strokeWidth={4} />
            <path d="M9 6.6 14 3v5z" strokeWidth={4} />
          </g>
        </mask>
        <mask id={eyesId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-cheese__inner-eyes">
            <circle cx="3.9" cy="5.1" r=".85" fill="#000" stroke="none" />
            <circle cx="6.7" cy="5.1" r=".85" fill="#000" stroke="none" />
          </g>
        </mask>
      </defs>
      {/* the mouse, always cut off where the cheese hides it */}
      <g className="la-cheese__fx-peek" mask={`url(#${maskId})`}>
        <g className="la-cheese__fx-mouse">
          <g fill="currentColor" stroke="none" mask={`url(#${eyesId})`}>
            <circle className="la-cheese__fx-ink" cx="2.3" cy="2.3" r="2" />
            <circle className="la-cheese__fx-ink" cx="8.3" cy="2.3" r="2" />
            <circle className="la-cheese__fx-ink" cx="5.3" cy="5.7" r="3.5" />
          </g>
        </g>
      </g>
      <g className="la-cheese__cheese">
        <path d="M14 11a3 3 0 0 1-6 0 5 5 0 0 1 6 0" />
        <path d="M14.292 2.436a1.55 1.55 0 0 1 1.463-.088l.278.13A10.33 10.33 0 0 1 22 11v8a2 2 0 0 1-2 2h-1.75a.28.28 0 0 1-.265-.25 2 2 0 0 0-3.97 0 .28.28 0 0 1-.265.25H4a2 2 0 0 1-2-2v-.75a.28.28 0 0 1 .25-.265 2 2 0 0 0-.046-3.975.21.21 0 0 1-.204-.214v-2.678a2 2 0 0 1 .952-1.703l6.062-3.732a.3.3 0 0 1 .27-.002A2.5 2.5 0 0 0 13 3.5l-.002-.104a.3.3 0 0 1 .122-.24z" />
        <path d="M22 11h-8" />
        <path d="M8 11H2" />
      </g>
    </svg>
  )
}

export default CheeseIcon
