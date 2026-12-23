import type { SVGProps } from 'react'

export interface FileBracesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// An object in braces: a solid ball of data swells up between them, shoving them apart; they hold it a beat, then clamp down and
// squeeze it out of existence, and ease back apart.
const css = `
.la-file-braces__fx-object { transform-box: view-box; transform-origin: 12px 15px; }
.la-file-braces__fx-object { opacity: 0; }
.la-file-braces:hover .la-file-braces__left, .la-file-braces.la-on .la-file-braces__left { animation: la-file-braces-left 1.1s both; }
.la-file-braces:hover .la-file-braces__right, .la-file-braces.la-on .la-file-braces__right { animation: la-file-braces-right 1.1s both; }
.la-file-braces:hover .la-file-braces__fx-object, .la-file-braces.la-on .la-file-braces__fx-object { animation: la-file-braces-object 1.1s both, la-file-braces-show 1.1s both; }
@keyframes la-file-braces-left {
  0%, 6% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%, 52% { transform: translateX(-1.3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64%, 70% { transform: translateX(1.4px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-file-braces-right {
  0%, 6% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%, 52% { transform: translateX(1.3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64%, 70% { transform: translateX(-1.4px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-file-braces-show {
  0%, 4% { opacity: 0; }
  4.1%, 64% { opacity: 1; }
  64.1%, 100% { opacity: 0; }
}
@keyframes la-file-braces-object {
  0%, 4% { transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%, 52% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64%, 100% { transform: scale(.35, 1.1); }
}
@media (prefers-reduced-motion: reduce) { .la-file-braces .la-file-braces__left, .la-file-braces .la-file-braces__right, .la-file-braces .la-file-braces__fx-object { animation: none !important; } }
`

export function FileBracesIcon({ size = 24, animate, className, ...props }: FileBracesIconProps) {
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
      className={`la-file-braces${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <circle className="la-file-braces__fx-object" cx="12" cy="15" r="2.1" fill="currentColor" stroke="none" />
      <path className="la-file-braces__left" d="M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1" />
      <path className="la-file-braces__right" d="M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1" />
    </svg>
  )
}

export default FileBracesIcon
