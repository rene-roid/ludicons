import type { SVGProps } from 'react'

export interface LetterSpacingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Elbow room, please: the two margins close in until the A is squeezed thin and tall between them; it has had enough,
// plants its feet and does the splits, kicking both walls back so hard they bend, and then stands at ease again.
const css = `
.la-letter-spacing .la-letter-spacing__fx-wall-l, .la-letter-spacing .la-letter-spacing__fx-wall-r { opacity: 0; }
.la-letter-spacing:hover .la-letter-spacing__a, .la-letter-spacing.la-on .la-letter-spacing__a { animation: la-letter-spacing-a 1.2s both; }
.la-letter-spacing:hover .la-letter-spacing__bar, .la-letter-spacing.la-on .la-letter-spacing__bar { animation: la-letter-spacing-bar 1.2s both; }
.la-letter-spacing:hover .la-letter-spacing__left, .la-letter-spacing.la-on .la-letter-spacing__left { animation: la-letter-spacing-left 1.2s both; }
.la-letter-spacing:hover .la-letter-spacing__right, .la-letter-spacing.la-on .la-letter-spacing__right { animation: la-letter-spacing-right 1.2s both; }
.la-letter-spacing:hover .la-letter-spacing__fx-wall-l, .la-letter-spacing.la-on .la-letter-spacing__fx-wall-l { animation: la-letter-spacing-bowl 1.2s both; }
.la-letter-spacing:hover .la-letter-spacing__fx-wall-r, .la-letter-spacing.la-on .la-letter-spacing__fx-wall-r { animation: la-letter-spacing-bowr 1.2s both; }
@keyframes la-letter-spacing-a {
  0% { d: path("m8 16 3.453-7.648a.6.6 0 0 1 1.094.001L16 16"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25% { d: path("m10.2 16 1.18-10.2a.6.6 0 0 1 1.22.001L13.8 16"); animation-timing-function: linear; }
  36.67% { d: path("m10.2 16 1.18-10.2a.6.6 0 0 1 1.22.001L13.8 16"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.17% { d: path("m4.6 16 6.85-5.6a.6.6 0 0 1 1.094.001L19.4 16"); animation-timing-function: linear; }
  61.67% { d: path("m4.6 16 6.85-5.6a.6.6 0 0 1 1.094.001L19.4 16"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { d: path("m8 16 3.453-7.648a.6.6 0 0 1 1.094.001L16 16"); animation-timing-function: linear; }
  100% { d: path("m8 16 3.453-7.648a.6.6 0 0 1 1.094.001L16 16"); }
}
@keyframes la-letter-spacing-bar {
  0% { d: path("M15 14H9"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25% { d: path("M13.4 14H10.6"); animation-timing-function: linear; }
  36.67% { d: path("M13.4 14H10.6"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.17% { d: path("M16 14H8"); animation-timing-function: linear; }
  61.67% { d: path("M16 14H8"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { d: path("M15 14H9"); animation-timing-function: linear; }
  100% { d: path("M15 14H9"); }
}
@keyframes la-letter-spacing-left {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25% { opacity: 1; transform: translateX(4.2px); animation-timing-function: linear; }
  37.5% { opacity: 1; transform: translateX(4.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.83% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  40.92% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  75% { opacity: 1; transform: none; animation-timing-function: linear; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-letter-spacing-right {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25% { opacity: 1; transform: translateX(-4.2px); animation-timing-function: linear; }
  37.5% { opacity: 1; transform: translateX(-4.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.83% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  40.92% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  75% { opacity: 1; transform: none; animation-timing-function: linear; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-letter-spacing-bowl {
  0% { opacity: 0; d: path("M3 3C3 9 3 12 3 15S3 20 3 21"); animation-timing-function: steps(1, end); }
  40.92% { opacity: 1; d: path("M3 3C3 9 3 12 3 15S3 20 3 21"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.67% { opacity: 1; d: path("M3 3C3 8 1.1 12 1.1 15S3 20 3 21"); animation-timing-function: linear; }
  61.67% { opacity: 1; d: path("M3 3C3 8 1.1 12 1.1 15S3 20 3 21"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74.92% { opacity: 1; d: path("M3 3C3 9 3 12 3 15S3 20 3 21"); animation-timing-function: steps(1, end); }
  75% { opacity: 0; d: path("M3 3C3 9 3 12 3 15S3 20 3 21"); animation-timing-function: steps(1, end); }
  100% { opacity: 0; d: path("M3 3C3 9 3 12 3 15S3 20 3 21"); }
}
@keyframes la-letter-spacing-bowr {
  0% { opacity: 0; d: path("M21 3C21 9 21 12 21 15S21 20 21 21"); animation-timing-function: steps(1, end); }
  40.92% { opacity: 1; d: path("M21 3C21 9 21 12 21 15S21 20 21 21"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.67% { opacity: 1; d: path("M21 3C21 8 22.9 12 22.9 15S21 20 21 21"); animation-timing-function: linear; }
  61.67% { opacity: 1; d: path("M21 3C21 8 22.9 12 22.9 15S21 20 21 21"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74.92% { opacity: 1; d: path("M21 3C21 9 21 12 21 15S21 20 21 21"); animation-timing-function: steps(1, end); }
  75% { opacity: 0; d: path("M21 3C21 9 21 12 21 15S21 20 21 21"); animation-timing-function: steps(1, end); }
  100% { opacity: 0; d: path("M21 3C21 9 21 12 21 15S21 20 21 21"); }
}
@media (prefers-reduced-motion: reduce) { .la-letter-spacing .la-letter-spacing__a, .la-letter-spacing .la-letter-spacing__bar, .la-letter-spacing .la-letter-spacing__left, .la-letter-spacing .la-letter-spacing__right, .la-letter-spacing .la-letter-spacing__fx-wall-l, .la-letter-spacing .la-letter-spacing__fx-wall-r { animation: none !important; } }
`

export function LetterSpacingIcon({ size = 24, animate, className, ...props }: LetterSpacingIconProps) {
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
      className={`la-letter-spacing${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-spacing__bar" d="M15 14H9" />
      <path className="la-letter-spacing__right" d="M21 3v18" />
      <path className="la-letter-spacing__left" d="M3 3v18" />
      <path className="la-letter-spacing__a" d="m8 16 3.453-7.648a.6.6 0 0 1 1.094.001L16 16" />
      <path className="la-letter-spacing__fx-wall-l" d="M3 3C3 9 3 12 3 15S3 20 3 21" />
      <path className="la-letter-spacing__fx-wall-r" d="M21 3C21 9 21 12 21 15S21 20 21 21" />
    </svg>
  )
}

export default LetterSpacingIcon
